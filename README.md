# Hotel Management Tool

A full-stack **Hotel Management System** built using **Node.js, Express.js, and MongoDB**.  
It provides secure authentication and scalable backend APIs for hotel management operations.


##  Features
-  User Signup & Login system
-  Password hashing using bcryptjs
-  JWT authentication
-  Cookie-based session management
-  RESTful API architecture
-  MongoDB database integration
-  MVC structured backend


## Tech Stack
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB, Mongoose  
- **Authentication:** JSON Web Token (JWT)  
- **Security:** bcryptjs  
- **Environment:** dotenv  


## Project Structure
hotel-management-tool/
│
├── models/ # Mongoose schemas
├── controllers/ # Business logic
├── routes/ # API routes
├── middlewares/ # Auth middleware
├── config/ # Database config
├── app.js # Entry point
└── .env


## ⚙️ Installation & Setup
### 1. Clone the repository
```bash
git clone https://github.com/sj3101/hotel-management-tool.git
```
### 2. Navigate to project folder
```bash
cd hotel-management-tool
```
### 3. Install dependencies
```bash
npm install
```
### 4. Create .env file
```bash
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```
### 5. Run the Server
```bash
npm start
```


 ## API Endpoints
Auth Routes
- Signup: 
POST /api/v1/auth/signup
- Login: 
POST /api/v1/auth/login


## Future Improvements
- Room booking system
- Admin dashboard
- Payment gateway integration
- Role-based access control
- Frontend built with React.js
