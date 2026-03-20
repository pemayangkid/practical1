# Introduction

This project involved creating a front-end version of the TikTok web interface using Next.js. The main aim was to understand how a modern web application is structured while building a simple but functional interface.

The work started from setting up a Next.js project, organizing folders, and gradually building different parts like navigation, video feed, and multiple pages. Later, login and signup forms were added with proper validation. Even without a backend, the project still simulates real user interaction and gives a clear idea of how a real application works.

Overall, the project helped in understanding both the structure and design of a web application while following a step-by-step development process.

# Main Concepts Applied

->Next.js Setup and App Router
The project was created using Next.js with the App Router. Pages like profile, upload, explore, and login were organized inside the app folder, making routing simple and structured. The main layout.js file was used to keep a consistent layout across all pages.

->Project Structure and Organization
Folders like components/layout, components/ui, and different page directories were created to keep the project clean and easy to manage. This made it easier to find files and maintain the code.

->Layout and Navigation
A main layout component was created to include a sidebar and navigation links. This layout was reused across all pages, which helped maintain consistency and avoid repeating code.

->Tailwind CSS Styling
Tailwind CSS was used for styling the entire interface. It allowed quick design using utility classes instead of writing custom CSS. This made the development faster and the UI more consistent.

->Component-Based Design
The UI was divided into smaller components like VideoCard and VideoFeed. This made the interface easier to build and reuse, especially when creating the video feed layout.

->Icons and UI Elements
The react-icons package was added to improve the design. Icons were used for actions like navigation and interaction, making the interface look more realistic.

->Form Handling with React Hook Form
Login and signup forms were created using react-hook-form. It helped manage form inputs, validation, and error messages in a simple way. Features like required fields, email format, and password matching were implemented.

->Validation and User Feedback
Form validation ensured that users enter correct information. Loading states were also added to show feedback when forms are submitted, making the experience smoother.

# What I Learned

This project helped me understand how a web application is built step by step. I learned how to set up a Next.js project and organize files properly.
I also understood how layouts work and how one layout can be shared across multiple pages. Creating components showed me how to break down a large interface into smaller parts.
Another important thing I learned was form handling. Using react-hook-form made validation easier and more structured. I also realized how important user feedback is, such as showing loading states during form submission.

Overall, the project improved my confidence in building front-end applications.

# Challenges Faced and How I Overcame Them

1. Understanding Layout and Routing in Next.js
One of the main difficulties I faced was understanding how the layout.js file works with the App Router. At first, I was confused about why my layout was not showing across all pages or why some changes were not applied.
I resolved this by carefully reviewing how the App Router structure works and ensuring that my layout component was properly wrapped around all pages. Once I understood this concept, managing the overall structure became much easier.

2. Implementing Form Validation (Especially Password Matching)
Creating the login and signup forms was challenging, particularly when handling validation. The most difficult part was making sure the “confirm password” field correctly matched the original password.
I overcame this by using the watch function from react-hook-form, which allowed me to track the password value and compare it dynamically. This helped me implement accurate validation.

3. Structuring and Organizing Components Properly
While building the video feed, I initially struggled with how to organize the code. Trying to handle everything in a single file made the code confusing and difficult to manage.
I solved this by breaking the UI into smaller components like VideoCard and VideoFeed. This made the code cleaner, more reusable, and easier to understand.

# Conclusion

This project was a helpful introduction to modern web development using Next.js. It showed how a complete application can be built step by step, starting from setup to creating multiple pages and features.
Using Tailwind CSS made styling easier, while react-hook-form simplified form handling. The final result is a clean and functional front-end that reflects the structure of a real-world application.
This project also creates a strong foundation for future improvements, such as adding a backend, storing data, and making the application fully functional.