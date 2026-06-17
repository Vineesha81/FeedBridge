# FeedBridge – Food Waste Management & Donation Network

FeedBridge is a web-based platform that helps reduce food waste by connecting food donors with NGOs. It allows users to share surplus food and enables organizations to efficiently collect and distribute it.

---

## Quick Start

Clone the repository

```
git clone https://github.com/your-username/FeedBridge.git
cd FeedBridge
```

Install dependencies

```
npm install
```

Run the application

```
node server.js
```

Open in browser

```
http://localhost:3000
```

---

## Features

* User authentication (Register / Login)
* Role-based access (Donor and NGO)
* Add and manage food donations
* View available food listings
* Accept food requests (NGO side)
* Status tracking (Available / Accepted)
* Basic dashboard for managing activities
* Map integration for location reference

---

## How It Works

### 1. Donor Flow

* Register as a donor
* Add food details (name, quantity, location)
* View and manage your donations

### 2. NGO Flow

* Register as an NGO
* Browse available food donations
* Accept food requests
* Track donation status

---

## Tech Stack

**Frontend**

* HTML
* CSS
* JavaScript

**Backend**

* Node.js
* Express (if used)

---

## Project Structure

```
FeedBridge/
│
├── server.js
├── package.json
├── package-lock.json
│
├── index.html
├── login.html
├── register.html
├── dashboard.html
├── donate.html
├── request.html
├── map.html
├── profile.html
├── forgot.html
│
└── README.md
```

---

## Configuration

No database setup is required for basic usage. The application currently runs with simple data handling logic and can be extended to use a database like MongoDB for persistent storage.

---

## Future Scope

* Database integration (MongoDB)
* Real-time updates between users
* Notification system
* Improved UI/UX design
* Mobile-friendly enhancements

---

## Author

Vineesha

---

## License

This project is licensed under the MIT License.
