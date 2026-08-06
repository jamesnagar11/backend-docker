## Steps to start the project locally

# Manual Setup Steps
- Install node 
- git clone 'repo url'
- cd 'project folder'
- npm install
- start the db locally or get yourself a cloud db url
    - docker run -d -e POSTGRES_PASSWORD=secretpassword -p 5432:5432 postgres
    - go to neondb and get a free db
- copy the db url in .env
- npx prisma migrate
- npx prisma generate

- npm run build
- npm run start

# Docker Setup Steps
- Install Docker
- Create Network
    - docker network create user_network
- Start Postgres
    - docker run -d -p 5432:5432 --name postgres --network user_network -e POSTGRES_PASSWORD=secretpassword postgres
- Build the image for the current project
    - docker build --network host -t backend22 .    
- Run docker image
    - docker run -d --name backend22-container --network user_network -p 9000:8080 -e DATABASE_URL=postgresql://postgres:secretpassword@postgres:5432/postgres backend22

# Docker Compose Setup Steps
- Install Docker
- docker compose up --build