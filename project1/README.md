//Time-Off Microservice

Description

This project is a Time-Off Microservice built using Node.js and Express.
It allows employees to apply for leave requests and managers to approve or reject them.

---

##  Features

* User Registration & Login (JWT Authentication)
* Apply for Leave
* View Leave Requests
* Manager Approval / Rejection
* Role-based Access Control

---

##  Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication

---

## Setup Instructions

### 1 Install dependencies

```bash
npm install
```

### 2. Create .env file

Create a `.env` file in the root folder and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/timeoff
JWT_SECRET=secret123
```

### 3. Run the project

```bash
npm run dev
```

---

##  API Endpoints

### Auth Routes

* POST /api/auth/register
* POST /api/auth/login

### Leave Routes

 POST /api/leaves → Apply leave
 GET /api/leaves → Get user leaves
 PATCH /api/leaves/:id → Approve/Reject leave (Manager only)

---

## Authentication

Protected routes require JWT token in headers:

```
Authorization: <your_token>
```


## Assumptions
Each user has a default leave balance
Only managers can approve/reject leave requests
Valid date range is required for leave


##  Notes
node_modules is excluded from submission
 .env file is not included for security reasons
 Project follows MVC architecture

## Future Improvements
Leave balance deduction
Overlapping leave validation
Pagination
API documentation (Swagger)


