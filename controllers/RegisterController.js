const bcrypt = require('bcryptjs');
const prisma = require('../prisma/client');
const { validationResult } = require('express-validator');

const register = async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty())
        return res.status(422).json({ errors: errors.array() });

    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const user = await prisma.user.create({
        data: {
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
        },
    });

    const { password, ...userWithoutPassword } = user;

    res.status(201).json({
        message: 'Register success',
        data: userWithoutPassword,
    });
};

module.exports = { register };
