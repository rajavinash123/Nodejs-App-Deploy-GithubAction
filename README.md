# Node.js Docker Deployment Learning Project

## Overview

This project is a simple Node.js and Express application created to learn:

* Docker
* Docker Compose
* GitHub
* GitHub Actions
* CI/CD
* Server Deployment

The application exposes a simple API endpoint and is containerized using Docker.

---

## Tech Stack

* Node.js
* Express.js
* Docker
* Docker Compose
* GitHub Actions

---

## Project Structure

```text
.
├── Dockerfile
├── docker-compose.yml
├── package.json
├── package-lock.json
├── index.js
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd project-name
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
node index.js
```

---

## Docker Setup

Build Docker image:

```bash
docker build -t api .
```

Run Docker container:

```bash
docker run -it --rm -p 8081:8080 api
```

Open:

```text
http://localhost:8081
```

---

## Docker Compose

Start services:

```bash
docker compose up -d
```

Stop services:

```bash
docker compose down
```

Rebuild and start:

```bash
docker compose up -d --build
```

---

## API Endpoint

### GET /

Response:

```json
{
  "message": "hello world"
}
```

---

## CI/CD Workflow

Deployment workflow:

1. Push code to GitHub
2. GitHub Actions is triggered
3. Connect to server using SSH
4. Pull latest code
5. Run Docker Compose
6. Application is updated automatically

---

## Learning Goals

* Learn Node.js backend development
* Learn Docker fundamentals
* Learn container deployment
* Learn GitHub Actions
* Learn CI/CD pipelines
* Learn VPS deployment

---

## Author

Avinash Kumar
Computer Science Engineering Student
