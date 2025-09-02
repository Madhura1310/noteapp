from flask import Blueprint, request, jsonify, current_app
from datetime import datetime, timedelta
from app.models import User, Note
from app.utils import check_password, hash_password
import jwt
import os
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash, check_password_hash

load_dotenv()

main = Blueprint('main', __name__)

SECRET_KEY = os.getenv('SECRET_KEY', 'your-secret-key')

def get_db(app):
    from flask import current_app
    return current_app.db

def token_required(f):
    def decorator(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        
        try:
            # Remove 'Bearer ' prefix if present
            if token.startswith('Bearer '):
                token = token[7:]
                
            data = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
            current_user = data['user_id']
        except Exception as e:
            print(f"Token error: {e}")
            return jsonify({'message': 'Token is invalid'}), 401
        
        return f(current_user, *args, **kwargs)
    
    decorator.__name__ = f.__name__
    return decorator

@main.route('/', methods=['GET'])
def index():
    db = get_db(main)
    if db is None:
        return jsonify({'message': 'Note Taking API is running!', 'db_status': 'disconnected'}), 200
    return jsonify({'message': 'Note Taking API is running!', 'db_status': 'connected'}), 200

@main.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    if not data:
        return jsonify({"message": "No data provided"}), 400

    user_name = data.get("user_name")
    user_email = data.get("user_email")
    password = data.get("password")

    if not user_name or not user_email or not password:
        return jsonify({"message": "Missing fields"}), 400

    db = current_app.db
    existing = db.users.find_one({"user_email": user_email})
    if existing:
        return jsonify({"message": "Email already exists"}), 400

    # Hash the password
    hashed_password = generate_password_hash(password)

    now = datetime.utcnow()

    # Generate user_id
    from bson import ObjectId
    user_id = str(ObjectId())
    
    db.users.insert_one({
        "user_id": user_id,
        "user_name": user_name,
        "user_email": user_email,
        "password": hashed_password,
        "created_on": now,
        "last_update": now
    })

    return jsonify({"message": "User registered successfully"}), 201

@main.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    if not data:
        return jsonify({"message": "No data provided"}), 400

    user_email = data.get("user_email")
    password = data.get("password")

    if not user_email or not password:
        return jsonify({"message": "Missing fields"}), 400

    db = current_app.db
    user = db.users.find_one({"user_email": user_email})

    if not user:
        return jsonify({"message": "Invalid email or password"}), 401

    # Check hashed password
    if not check_password_hash(user["password"], password):
        return jsonify({"message": "Invalid email or password"}), 401

    # Generate JWT token
    token = jwt.encode({
        'user_id': user['user_id'],
        'exp': datetime.utcnow() + timedelta(hours=24)
    }, SECRET_KEY, algorithm='HS256')

    return jsonify({
        "message": "Login successful",
        "token": token,
        "user": {
            "user_id": user["user_id"],
            "user_name": user["user_name"],
            "user_email": user["user_email"]
        }
    }), 200

@main.route('/notes', methods=['GET'])
@token_required
def get_notes(current_user):
    db = get_db(main)
    notes = list(db.notes.find({'user_id': current_user}))
    
    for note in notes:
        note['_id'] = str(note['_id'])
    
    return jsonify(notes), 200

@main.route('/notes', methods=['POST'])
@token_required
def create_note(current_user):
    db = get_db(main)
    data = request.get_json()
    
    # Check if data exists and has the required fields
    if not data:
        return jsonify({'message': 'No data provided'}), 400
    
    # Allow for different field names
    note_title = data.get('note_title') or data.get('title') or ''
    note_content = data.get('note_content') or data.get('content') or ''
    
    if not note_title or not note_content:
        return jsonify({'message': 'Missing note title or content'}), 400
    
    # Generate note_id
    from bson import ObjectId
    note_id = str(ObjectId())
    
    now = datetime.utcnow()
    
    note = {
        'note_id': note_id,
        'user_id': current_user,
        'note_title': note_title,
        'note_content': note_content,
        'created_on': now,
        'last_update': now
    }
    
    db.notes.insert_one(note)
    
    # Return the full note object instead of just the ID
    note['_id'] = str(note['_id'])  # Convert ObjectId to string
    return jsonify({'message': 'Note created successfully', 'note': note}), 201

@main.route('/notes/<note_id>', methods=['PUT'])
@token_required
def update_note(current_user, note_id):
    db = get_db(main)
    data = request.get_json()
    
    result = db.notes.update_one(
        {'note_id': note_id, 'user_id': current_user},
        {'$set': {
            'note_title': data.get('note_title'),
            'note_content': data.get('note_content'),
            'last_update': datetime.utcnow()
        }}
    )
    
    if result.modified_count == 0:
        return jsonify({'message': 'Note not found or unauthorized'}), 404
    
    return jsonify({'message': 'Note updated successfully'}), 200

@main.route('/notes/<note_id>', methods=['DELETE'])
@token_required
def delete_note(current_user, note_id):
    db = get_db(main)
    
    result = db.notes.delete_one({'note_id': note_id, 'user_id': current_user})
    
    if result.deleted_count == 0:
        return jsonify({'message': 'Note not found or unauthorized'}), 404
    
    return jsonify({'message': 'Note deleted successfully'}), 200 