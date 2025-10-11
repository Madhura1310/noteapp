# Notes App (Next.js + Flask + MongoDB Cloud)
 
This project has a **Next.js frontend** and a **Flask backend**.  
MongoDB Atlas (cloud) is used for database 

The features that this application consist of is user can register and login with there account and 
they can create the new note and store . i have used JWT session tocken for froentend and backend to store the 
login token and in backend to check whether the same user has login or not . and used next.js for frontend and backend 
with python , flask . and to store the data i have used MongoDB cloud and i have  place that MONGO_URI in the docker compose yml
file so access while building the docker image and also can add a note, edit the note and delete the note is acctually possible . 

# Run the Project with Docker
1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/notes-app.git
   cd notes-app
2. Update the .env file or edit docker-compose.yml with your MongoDB URI.
3. docker-compose up --build
4. Open in browser:
 Frontend: http://localhost:3000
 Backend API: http://localhost:5000


# Without Docker
If you don’t want Docker, you can run frontend and backend separately

frontend (next.js)
cd frontend
npm install
npm run dev

backend (Flask)
cd backend
pip install -r requirements.txt
python app.py

register page 
![image alt](https://github.com/Madhura1310/noteapp/blob/46d934fd851fcecae16299f71973c1d85d6fdf79/Screenshot%20(3).png)
![image alt](https://github.com/Madhura1310/noteapp/blob/afc504e741f36a433dc0fb1afde69e8f8bd9df04/Screenshot%20(2).png)
![image alt](https://github.com/Madhura1310/noteapp/blob/2640863adb3f4ac48efc1f5a8afde4d4f6a49f27/Screenshot%20(4).png)
![image alt](https://github.com/Madhura1310/noteapp/blob/da750c734d1f8cb02ebcc49629c92554c83df9bf/Screenshot%20(5).png)
