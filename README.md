# Dockerized URL Shortener Platform

## Project Overview

A full-stack containerized application built using React, Node.js, PostgreSQL, and Docker to demonstrate multi-container application deployment and Docker networking concepts.


# Tech Stack

# Docker
# React (Vite)
# Node.js
# Express.js
# PostgreSQL
# Docker Networking
# Docker Volumes



# Architecture

Frontend (React) → Backend API (Node.js/Express) → PostgreSQL Database


# Features

# Multi-container Docker deployment
# React frontend container
# Node.js backend API
# PostgreSQL database container
# Docker bridge networking
# Persistent Docker volumes
# Environment variable configuration
# Backend and database integration


# Project Structure

url-shortener/
├── backend/
├── frontend/
├── docs/
├── screenshots/
└── README.md


# How to Run

## Clone Repository

git clone <repository-url>
cd url-shortener


## Build Backend Docker Image

cd backend
docker build -t url-shortener-backend:v4 .
## Create Docker Network

docker network create url-network


## Run PostgreSQL Container


docker run -d \
--name postgres-db \
--network url-network \
-e POSTGRES_USER=urluser \
-e POSTGRES_PASSWORD=**** \
-e POSTGRES_DB=urldb \
-v postgres-data:/var/lib/postgresql/data \
-p 5432:5432 \
postgres:16


## Run Backend Container

docker run -d \
--name url-backend \
--network url-network \
-p 5001:8000 \
-e PORT=8000 \
url-shortener-backend:v4


## Run Frontend

cd frontend
npm install
nohup npm run dev -- --host > vite.log 2>&1 &


Frontend URL:

http://<VM-IP>:5173


# Screenshots

## Frontend

![Frontend](screenshots/frontend-running.png)

## Running Containers

![Docker PS](screenshots/docker-ps.png)

## Backend API Response

![Backend API](screenshots/backend-api.png)


# Learning Outcomes

This project helped in understanding:

# Docker images and containers
# Multi-container application deployment
# Docker networking
# Port mapping
# Persistent Docker storage
# Environment variables
# Backend and database communication
# Full-stack containerized architecture

# Documentation

Detailed implementation steps are available in:

docs/project-setup.md


