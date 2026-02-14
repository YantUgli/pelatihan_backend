const prisma = require('../prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    const user = await prisma.user.findUnique({
        where: { email: req.body.email },
    });

    if (!user)
        return res.status(401).json({ message: 'Invalid credentials' });

    const isPasswordValid = await bcrypt.compare(
        req.body.password,
        user.password
    );

    if (!isPasswordValid)
        return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
        { id: user.id },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );

    res.json({
        message: 'Login success',
        token,
    });
};

module.exports = { login };
