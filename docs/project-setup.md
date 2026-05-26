# Dockerized URL Shortener Platform

## Project Overview

This project demonstrates a full-stack containerized application using:

1. Docker
2. Node.js Backend
3. React Frontend
4. PostgreSQL Database
5. Docker Networking
6. Docker Volumes

The primary objective of this project was to learn practical Docker and DevOps concepts including:

1.Docker images
2. Containers
3. Port mapping
4. Volumes
5. Custom Docker networks
6. Multi-container communication
7. Frontend and backend separation


# Step 1 — Project Directory Creation

Created main project directory:

mkdir -p /opt/projects/url-shortener


Created backend and frontend folders:

bash id="proj2"
mkdir backend frontend

# Step 2 — Backend Setup

Moved into backend directory:

cd backend


Initialized Node.js application:

npm init -y

Installed dependencies:

npm install express pg


Created backend application file:

vi server.js

# Step 3 — Backend Dockerfile

Created Dockerfile:


FROM node:22

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]


Created .dockerignore file:

node_modules
npm-debug.log

# Step 4 — Build Docker Image

Moved into backend directory:

cd /opt/projects/url-shortener/backend


Built Docker image:

docker build -t url-shortener-backend:v1 .


Verified Docker images:

docker images


# Step 5 — Run Backend Container

Started backend container:

docker run -d -p 5000:5000 --name url-backend url-shortener-backend:v1

Verified running containers:

docker ps


Verified backend logs:

docker logs url-backend


Tested backend API:
curl http://localhost:5000
`

# Step 6 — Docker Optimization

Created .dockerignore file:

node_modules
npm-debug.log


Rebuilt optimized Docker image:

docker build -t url-shortener-backend:v2 .

Observed Docker layer caching and reduced build context size.


# Step 7 — Environment Variables

Modified backend application to use environment variables:

const PORT = process.env.PORT || 5000;


Built updated image:

docker build -t url-shortener-backend:v3 .


Ran container using custom environment variable:

docker run -d \
-p 5001:8000 \
-e PORT=8000 \
--name url-backend \
url-shortener-backend:v3



# Step 8 — Docker Network Creation

Created custom Docker bridge network:


docker network create url-network


Verified available Docker networks:

docker network ls


This custom network allowed backend and database containers to communicate internally using container names.



# Step 9 — PostgreSQL Container Setup

Started PostgreSQL container:

docker run -d \
--name postgres-db \
--network url-network \
-e POSTGRES_USER=urluser \
-e POSTGRES_PASSWORD=123456 \
-e POSTGRES_DB=urldb \
-v postgres-data:/var/lib/postgresql/data \
-p 5432:5432 \
postgres:16


Verified running containers:

docker ps


Verified Docker volumes:


docker volume ls


Verified network connectivity:


docker network inspect url-network


# Step 10 — Backend and PostgreSQL Connectivity

Connected backend container to Docker network:


docker network connect url-network url-backend


Verified backend container could resolve PostgreSQL container hostname:

docker exec -it url-backend /bin/bash


Inside container:

getent hosts postgres-db


This verified Docker internal DNS resolution

# Step 11 — PostgreSQL Integration in Backend

Installed PostgreSQL Node.js package:

npm install pg


Modified backend application to connect with PostgreSQL database using:

1. host
2. username
3. password
4. database name
5. port

Built updated backend image:

docker build -t url-shortener-backend:v4 .


Recreated backend container:

docker stop url-backend
docker rm url-backend


Started updated backend container:

docker run -d \
--name url-backend \
--network url-network \
-p 5001:8000 \
-e PORT=8000 \
url-shortener-backend:v4


Verified backend logs:


docker logs url-backend

Tested API response:

curl http://localhost:5001


Successful API response confirmed:

1. Backend container working
2. PostgreSQL connectivity working
3. Docker networking functioning correctly


# Step 12 — Frontend Setup

Moved into project root directory:


cd /opt/projects/url-shortener


Created fresh React frontend using Vite:


npm create vite@latest frontend -- --template react


Moved into frontend directory:


cd frontend


Installed frontend dependencies:
npm install


Started frontend development server:


npm run dev -- --host


Frontend application became accessible on:
http://localhost:5173

or

http://<VM-IP>:5173


Verified frontend in browser successfully

# Project Outcome

Successfully built a multi-container full-stack Docker application consisting of:

# React Frontend
# Node.js Backend
# PostgreSQL Database


Key DevOps concepts implemented:

1. Docker images
2. Docker containers
3. Port mapping
4. Environment variables
5. Docker networking
6. Persistent Docker volumes
7. Container-to-container communication
8. Backend and database integration
9. Frontend application deployment

This project provided hands-on practical experience with Docker-based application deployment and infrastructure management.

