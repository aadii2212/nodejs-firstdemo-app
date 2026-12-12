Node.js Application – Docker Deployment

Project Overview

This project demonstrates how to containerize and run a Node.js application using Docker.

The application is developed using Node.js and packaged into a Docker image. The Docker image can be stored and shared through Docker Hub, while the source code is maintained in GitHub.

This project is part of my DevOps Internship assignment.

Technologies Used

- Node.js – Backend application
- Docker – Application containerization
- Docker Hub – Docker image repository
- Git – Version control
- GitHub – Source code hosting
- VS Code – Development environment

Project Structure

nodejs-firstdemo-app/
│
├── app.js
├── app.test.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .dockerignore
├── .gitignore
└── README.md

Application Features

- Simple Node.js HTTP server.
- Runs on port 3000.
- Dockerized application.
- Automated application testing using Node.js test runner.
- Docker image creation and container execution.

Run the Application Locally

1. Clone the Repository
   
[gh repo clone aadii2212/nodejs-firstdemo-app](https://github.com/aadii2212/nodejs-firstdemo-app.git)


3. Navigate to the Project

cd nodejs-firstdemo-app

3. Install Dependencies

npm install

4. Start the Application

npm start

Open your browser:

http://localhost:3000

Expected output:

"Hello ! My first Devops CI/CD project i.e, Automate code deployment using CI/CD pipelines(GitHub Actions)"

Run Tests

npm test

Docker Deployment

1. Build Docker Image

docker build -t nodejs-firstdemo-app .

2. Run Docker Container

docker run -d -p 3000:3000 --name my-node-container nodejs-firstdemo-app

3. Check Running Containers

docker ps

4. Access the Application

http://localhost:3000

5. Stop the Container

docker stop my-node-container

Docker Hub

The Docker image is stored in Docker Hub.

Docker Hub Repository:
https://hub.docker.com/r/aadii2212/nodejs-firstdemo-app

To pull the image:

docker pull aadii2212/nodejs-firstdemo-app:latest

To run the pulled image:

docker run -d -p 3000:3000 aadii2212/nodejs-firstdemo-app:latest

Learning Outcomes

Through this project, I learned:

- How to create and run a Node.js application.
- How to write a Dockerfile.
- How to build Docker images.
- How to create and manage Docker containers.
- How to publish Docker images to Docker Hub.
- How to maintain source code using Git and GitHub.
- Basics of application testing and DevOps workflows.

Author

Aditya Raj
IT Graduate | Aspiring Java Developer & DevOps Engineer
