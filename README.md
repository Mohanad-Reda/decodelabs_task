# DecodeLabs Internship Tasks

This repository contains my submissions for the DecodeLabs internship tasks.

## Repository Structure

```
decodelabs_tasks/
│
├── README.md
├── DECODELABS_TASK1_AND_TASK2_NEBRO_HOUSE/
│   ├── public/
│   ├── data/
│   ├── server.js
│   ├── package.json
│   └── ...
```

---

# Task 1 – Responsive Website

A responsive promotional website for **Nebro Nubian House** built using HTML, CSS, and JavaScript.

### Features

- Responsive navigation menu
- Hero section
- About section
- Features section
- Gallery
- Contact section
- Social media links
- Smooth scrolling
- Mobile-friendly layout

### Technologies

- HTML5
- CSS3
- JavaScript (ES6)

---

# Task 2 – Backend Integration

Task 2 was implemented by extending the Task 1 project instead of creating a separate application.

The website was enhanced with an Express.js backend to provide API functionality and persistent storage for contact form submissions.

### Features

- Express.js server
- Static file serving
- REST API
- GET endpoint
- POST endpoint
- Backend validation
- JSON request handling
- Contact form integration
- Persistent message storage using a JSON file

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/status` | Returns API status |
| POST | `/api/messages` | Receives and stores contact form messages |

---

# Project Structure

```
Task1_Task2_Nebro/
│
├── public/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── images
│
├── data/
│   └── messages.json
│
├── server.js
├── package.json
└── package-lock.json
```

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd Task1_Task2_Nebro
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node server.js
```

Open the application:

```
http://localhost:3000
```

---

# Skills Demonstrated

- Responsive Web Design
- DOM Manipulation
- Event Handling
- Fetch API
- REST API Development
- Express.js
- Node.js
- JSON Handling
- File System Operations
- Backend Validation

---

# Author

**Mohanad Reda**

Computer Science Student  
MSA University