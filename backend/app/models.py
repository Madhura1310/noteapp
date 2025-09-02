from datetime import datetime
import uuid
from app.utils import hash_password

class User:
    def __init__(self, user_name, user_email, password):
        self.user_id = str(uuid.uuid4())
        self.user_name = user_name
        self.user_email = user_email
        self.password = hash_password(password)
        self.last_update = datetime.utcnow()
        self.created_on = datetime.utcnow()
    
    def to_dict(self):
        return {
            'user_id': self.user_id,
            'user_name': self.user_name,
            'user_email': self.user_email,
            'password': self.password,
            'last_update': self.last_update,
            'created_on': self.created_on
        }

class Note:
    def __init__(self, user_id, note_title, note_content):
        self.note_id = str(uuid.uuid4())
        self.user_id = user_id
        self.note_title = note_title
        self.note_content = note_content
        self.last_update = datetime.utcnow()
        self.created_on = datetime.utcnow()
    
    def to_dict(self):
        return {
            'note_id': self.note_id,
            'user_id': self.user_id,
            'note_title': self.note_title,
            'note_content': self.note_content,
            'last_update': self.last_update,
            'created_on': self.created_on
        }