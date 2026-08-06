import express from 'express';
import { prisma } from './lib/prisma.js';

const app = express();

const PORT = 8080;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Hello World from docker-compose!',
    });
});

app.get('/users', async(req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        console.log(error);
        res.json({
            status: 'error',
            message: 'Failed to fetch users'
        });
    }
});

app.post('/users', async(req, res) => {
    try {
        const { name, email } = req.body;
        if(!name || !email) {
            return res.json({
                status: 'error',
                message: 'Name and email are required'
            });
        }
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });
        if(existingUser) {
            return res.json({
                status: 'error',
                message: 'User already exists'
            });
        }
        const user = await prisma.user.create({
            data: { name, email }
        });
        res.json(user);
    } catch (error) {
        console.log(error);
        res.json({
            status: 'error',
            message: 'Failed to create user'
        });
    }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});