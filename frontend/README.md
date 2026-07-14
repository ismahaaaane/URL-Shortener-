# Linky ; URL Shortener
   A full-stack URL Shortener application built with **Next.js**, **Express.js** and **MongoDB Atlas**. The application allows users to shorten long URLs, generate unique short links, and redirect users to the original website.
   **Note:** This project is currently configured to run locally. Generated short URLs use the local backend server (e.g., `http://localhost:5000/api/url/{shortCode}`). Deployment to a public hosting service is planned as a future improvement.

---
## Features
- Shorten long URLs
- Generate unique short codes using NanoID
- Redirect short URLs to the original website
- Store URLs in MongoDB Atlas
- Count the number of clicks for each shortened URL
- Copy shortened URLs with one click
- Responsive and modern user interface

---
## Tech Stack

### Frontend:
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend:
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- NanoID

## Future Improvements

- Deploy the frontend and backend to a public hosting service
- Replace localhost URLs with a public domain
- Add URL validation
- Build a URL analytics dashboard
- Generate QR codes for shortened URLs
- Add user authentication and personal URL history
- Support expiration dates for shortened URLs




