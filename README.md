# Quickart — Full-Stack MERN E-Commerce Platform

Quickart is a full-stack e-commerce web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It supports secure user authentication, integrated payments, image uploads, and a dedicated admin dashboard for managing products and orders.

🔗 **Live Demo:** https://quickcart-0w69.onrender.com/

---

## Features

- **User Authentication** — Secure signup/login flow using JWT (JSON Web Tokens), with protected routes on both the client and server.
- **Payment Integration** — Razorpay integration for handling real payment transactions, including success/failure states.
- **Image Uploads** — Product images are uploaded and served via Cloudinary, keeping the backend lightweight and images CDN-optimized.
- **Admin Dashboard** — A separate, role-protected interface for managing products, orders, and users.
- **Responsive Design** — Built mobile-first using React and CSS, ensuring a consistent experience across devices.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, JavaScript (ES6+), CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Auth | JWT |
| Payments | Razorpay |
| Image Hosting | Cloudinary |
| Version Control | Git & GitHub |

---

## Architecture & Key Decisions

**Authentication:** I used JWT instead of session-based auth to keep the backend stateless and easier to scale. Tokens are stored securely and validated via custom Express middleware on every protected route, including admin-only endpoints this let me reuse the same auth logic for both regular users and admins, just with an added role check.

**Payments:** Integrating Razorpay required handling asynchronous payment confirmation carefully I built webhook-style verification to make sure an order is only marked "paid" after the payment is actually confirmed server-side, not just based on the client's response. This avoids a common pitfall where a network drop on the client could incorrectly mark an unpaid order as complete.

**Image Uploads:** Rather than storing images directly on the server (which doesn't scale well and bloats the database), I used Cloudinary for image storage and delivery. This keeps the MongoDB documents lightweight (storing just the image URL) and gives faster load times via Cloudinary's CDN.

---

## Getting Started

```bash
# Clone the repository
git clone [your-repo-link]

# Install dependencies (client and server)
cd client && npm install
cd ../server && npm install

# Add environment variables
# Create a .env file in /server with:
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret
# RAZORPAY_KEY_ID=your_razorpay_key
# RAZORPAY_KEY_SECRET=your_razorpay_secret
# CLOUDINARY_URL=your_cloudinary_url

# Run the app
cd server && npm run dev
cd ../client && npm start
```

---

## What I'd Improve Next

- Add automated tests (Jest/React Testing Library) for critical flows like checkout and auth.
- Implement Redis caching for frequently accessed product listings to reduce database load.
- Add order status webhooks for real-time updates instead of polling.

---

## Author

**Arpit Pal**
[LinkedIn](https://www.linkedin.com/in/arpit-pal13/) · [GitHub](#) · arpit13p@gmail.com
