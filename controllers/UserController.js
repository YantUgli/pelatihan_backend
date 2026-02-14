const prisma = require('../prisma/client');

const findUsers = async (req, res) => {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
        },
    });

    res.json(users);
};

const createUser = async (req, res) => {
    const user = await prisma.user.create({
        data: req.body,
    });

    res.status(201).json(user);
};

module.exports = { findUsers, createUser };
