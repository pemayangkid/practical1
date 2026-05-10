# TikTok Web Interface Clone - Built with Next.js & Tailwind

This project is a basic front-end recreation of TikTok’s web interface using Next.js and Tailwind CSS. It includes a sidebar navigation, video feed layout, multiple pages, and authentication forms with validation using React Hook Form.

# Project Structure
tiktok-clone/
├── src/
│   ├── app/
│   │   ├── explore/
│   │   │   └── page.jsx
│   │   ├── following/
│   │   │   └── page.jsx
│   │   ├── live/
│   │   │   └── page.jsx
│   │   ├── login/
│   │   │   └── page.jsx
│   │   ├── profile/
│   │   │   └── page.jsx
│   │   ├── signup/
│   │   │   └── page.jsx
│   │   ├── upload/
│   │   │   └── page.jsx
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   │   ├── layout/
│   │   │   └── MainLayout.jsx
│   │   └── ui/
│   │       ├── VideoCard.jsx
│   │       └── VideoFeed.jsx
│   ├── lib/
│   └── globals.css
├── .gitignore
├── package.json
└── README.md
└── REFLECTION.md

# Getting Started
## Step 1: Create the Next.js App
Run the following command:
npx create-next-app@latest

# Selected Configuration
TypeScript: No
ESLint: Yes
Tailwind CSS: Yes
src/ directory: Yes
App Router: Yes
Import alias: No

## Step 2: Clean the Default Files
Simplified src/app/page.js by replacing it with a basic component.

Updated globals.css to only include Tailwind setup:
@import "tailwindcss";

## Step 3: Organize Project Folders
Created the following directories inside src/:

mkdir -p src/components/layout
mkdir -p src/components/ui
mkdir -p src/lib
mkdir -p src/app/profile
mkdir -p src/app/upload

## Step 4: Create Main Layout
Built MainLayout.jsx inside components/layout.
Added sidebar navigation and header.

Included links such as:
Home (For You)
Following
Explore
Live
Profile
Upload

## Step 5: Update Global Layout

Modified src/app/layout.js to wrap all pages with MainLayout.
Ensures the sidebar and layout remain consistent across pages.

## Step 6: Add Basic Pages

Created simple placeholder pages:
Profile
Upload
Explore
Following
Live

Each page currently displays a simple heading.

## Step 7: Run the Project
Start the development server:
npm run dev

Open in browser:
  http://localhost:3000

# Part 2: UI Layout & Main Interface

## Step 1: Install Icons
npm install react-icons

## Step 2: Improve Layout Design
Updated MainLayout.jsx to resemble TikTok’s web interface:
Sidebar with navigation links
Header with search and action buttons
Sections like suggested users

## Step 3: Build Video Components
Created two main components:

VideoCard.jsx
Displays a single video item
Includes buttons for like, comment, and share

VideoFeed.jsx
Renders multiple video cards
Simulates a scrolling feed

## Step 4: Connect Feed to Home Page
Updated src/app/page.js to display VideoFeed.

## Step 5: Add More Pages
Added additional routes:
/following
/explore
/live

Each page uses a similar structure.

## Step 6: Enhance Profile & Upload Pages
Improved layout and styling to match TikTok style.
Added basic UI structure (no backend yet).

# Part 3: Login & Signup Forms

## Step 1: Install Form Library
npm install react-hook-form

Features Implemented
Input validation
Error messages
Password confirmation check
Loading state on submit
Navigation between login and signup

## Step 2: Create Login Page

File:
src/app/login/page.jsx
Email and password fields
Validation rules applied

## Step 3: Create Signup Page

File:
src/app/signup/page.jsx

Includes:
Name
Email
Password
Confirm Password
Terms checkbox

## Step 4: Update Navigation

Updated MainLayout.jsx:
Sidebar login button links to /login

Header includes:
Upload
Profile
Signup

# Testing Checklist
Feature	Status
Page navigation works
Sidebar and header display properly
Video feed renders correctly
UI interaction buttons visible
Login validation works
Signup password matching works
Required fields validation
Loading state on submit
Navigation between auth pages

# Resources
Next.js. (n.d.). Next.js documentation. Retrieved March 16, 2026, from https://nextjs.org/docs 
Tailwind CSS. (n.d.). Tailwind CSS documentation. Retrieved March 16, 2026, from 
https://tailwindcss.com/docs 
React Hook Form. (n.d.). React Hook Form documentation. Retrieved March 16, 2026, from 
https://react-hook-form.com 
MDN Web Docs. (n.d.). Regular expressions (JavaScript). Retrieved March 16, 2026, from 
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions 

Run Locally
npm install
npm run dev

Visit:
http://localhost:3000