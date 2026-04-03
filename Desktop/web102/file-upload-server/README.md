# File Upload System (Node.js & Next.js)

## Project Overview
This project is a simple file upload web application built using Node.js (Express) for the backend and Next.js (React) for the frontend. The main goal was to create a system where users can upload PDF files through a web interface, and the server can receive, validate, and store those files securely.

The application allows users to select or drag and drop files, upload them to the server, and receive feedback on whether the upload was successful or not. The focus of this project is to understand how frontend and backend systems work together to handle file uploads in a real-world scenario.

## Implementation Approach
The system was developed by separating the frontend and backend into two different applications. The backend handles file processing, while the frontend provides the user interface.

On the backend, Express was used to create the server, and Multer middleware was configured to handle multipart form data. Multer is responsible for receiving files, storing them in a local folder, and applying validation rules such as file type and size limits.

On the frontend, a simple interface was created using Next.js. Users can select or drag and drop PDF files and upload them using Axios. The file is sent to the backend using a POST request.

File validation is handled on the backend to ensure that only PDF files under 5MB are accepted. Error handling is also implemented to provide clear feedback when uploads fail.

## Technology Stack
Backend: Node.js, Express.js
Frontend: Next.js (React)
File Handling: Multer
HTTP Requests: Axios
Middleware: CORS, Morgan
Environment Variables: Dotenv

## Setup Instructions

-> Created backend project
mkdir file-upload-server
cd file-upload-server
npm init -y
npm install express cors multer morgan dotenv

-> Run backend server
node server.js

-> Created frontend project
npx create-next-app@latest file-upload-client
cd file-upload-client
npm install axios react-dropzone react-hook-form

-> Start frontend
npm run dev

-> Open in browser
http://localhost:3000

## Application Structure

-> Pages/Routes:
The frontend uses page.js as the main interface for uploading files.

-> Component Organization:
All UI logic is handled inside the main page component, including file selection, drag-and-drop, and upload handling.

-> Backend Routes:
The backend uses /api/upload as the main route for handling file uploads.

-> State Management:
State is managed using the useState hook to store selected files and track upload progress.

## Component Architecture
project-folder/
├── file-upload-server/
│   ├── uploads/              # Stores uploaded files
│   ├── server.js             # Main backend server
│   ├── package.json          # Backend dependencies
│   └── .env                  # Environment variables
│
└── file-upload-client/
    ├── src/
    │   ├── app/
    │   │   └── page.js       # Main upload interface
    │   ├── styles/           # Styling files
    │   └── components/       # Optional reusable components
    ├── package.json          # Frontend dependencies
    └── next.config.js

## Key Components
-> File Upload Endpoint:
Purpose: Handles incoming file uploads on the backend.
Route: /api/upload
Function: Validates and stores files using Multer.

-> Frontend Upload Form:
Purpose: Allows users to select or drag and drop files.
Function: Sends file data to backend using Axios.

-> Multer Configuration:
Purpose: Controls file storage, naming, and validation.
Function: Accepts only PDF files and limits size to 5MB.

## Authentication Flow

Authentication is not included in this project. The focus was mainly on file upload functionality and backend integration.

## Features Implemented

-> File Upload Functionality:
Users can upload files from the frontend to the backend server.

-> File Type Validation:
Only PDF files are allowed for upload.

-> File Size Restriction:
Files larger than 5MB are rejected.

-> Drag and Drop Support:
Users can upload files using a drag-and-drop interface.

-> Error Handling:
Proper error messages are displayed for invalid uploads.

-> File Storage:
Uploaded files are stored in the backend uploads folder.

-> Frontend-Backend Integration:
Axios is used to connect the frontend with the backend API.

## Conclusion

This project helped in understanding how file uploads work in a full-stack application. It demonstrates how the frontend and backend communicate, how files are processed and stored, and how validation and error handling improve the overall system.

Overall, it provides a strong foundation for building more advanced web applications that require file handling and server communication.