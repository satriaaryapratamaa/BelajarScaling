const express = require('express');
const os = require('os');
const { PrismaClient } = require('@prisma/client');
const path = require('path');

const app = express();
const prisma = new PrismaClient();
const PORT = 3000;

app.use(express.json()); // Supaya bisa baca JSON dari frontend
app.use(express.static('public')); // Menyajikan file HTML

// Endpoint Register
app.post('/register', async (req, res) => {
    const { email, password } = req.body;
    const serverId = os.hostname();

    try {
        const user = await prisma.user.create({
            data: { email, password } 
            // Catatan: Di real world, password WAJIB di-hash (pake bcrypt)
        });
        res.json({ message: `Sukses daftar: ${user.email}`, serverId });
    } catch (error) {
        res.status(400).json({ message: "Email sudah terdaftar!", serverId });
    }
});

// Endpoint Login
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const serverId = os.hostname();

    const user = await prisma.user.findUnique({ where: { email } });

    if (user && user.password === password) {
        res.json({ message: "Login BERHASIL! Selamat datang.", serverId });
    } else {
        res.status(401).json({ message: "Email atau password salah.", serverId });
    }
});

app.listen(PORT, () => {
    console.log(`Server database siap di port ${PORT}`);
});