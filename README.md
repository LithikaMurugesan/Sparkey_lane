# SparkeyLane – Handmade Accessories E-Commerce Platform

SparkeyLane is a full-stack e-commerce web application developed to showcase handmade accessories and manage customer enquiries. It includes a customer-facing storefront and an admin dashboard for managing products, categories, enquiries, and business settings.

## Features

### Customer
- Browse available handmade accessories.
- View product details and categories.
- Submit product enquiries.
- Access business contact information and social media links.

### Admin Dashboard
- Secure admin authentication.
- Add, edit, activate, and deactivate products.
- Manage product categories.
- View and manage customer enquiries.
- Update business contact and social media settings.

### Backend and Security
- RESTful API development.
- MongoDB database integration.
- JWT-based authentication using HTTP-only cookies.
- Cloudinary image storage.
- API rate limiting.
- Helmet security headers.
- CORS configuration.

## Technologies Used

**Frontend**
- React
- Vite
- JavaScript
- Tailwind CSS
- HTML5 and CSS3

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Cloudinary

**Tools**
- Git and GitHub
- Postman
- MongoDB Compass
- Visual Studio Code

## Project Structure

```text
SparkeyLane/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── sparkey-lane/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
└── README.md
```

## Local Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/LithikaMurugesan/Sparkey_lane.git
cd Sparkey_lane
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the required environment variables.

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d
ADMIN_USERNAME=your_admin_username
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the backend:

```bash
npm start
```

### 3. Frontend setup

Open another terminal from the project root.

```bash
cd sparkey-lane
npm install
```

Create a `.env` file inside the `sparkey-lane` folder:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Environment Variables

Keep actual credentials and secret keys in local environment files or deployment platform environment settings. Never commit `.env` files to GitHub.

## Project Status

The core frontend and backend functionality has been implemented. Production deployment is in progress.

## Developer

**Lithika Murugesan**

- GitHub: https://github.com/LithikaMurugesan
- LinkedIn: https://linkedin.com/in/lithika-murugesan-459436258

---

*Built with React, Node.js, Express, and MongoDB.*
