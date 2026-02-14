const { body } = require('express-validator');
const prisma = require('../../prisma/client');

const validateRegister = [
    body('name').notEmpty().withMessage('Name is required'),

    body('email')
        .notEmpty()
        .isEmail()
        .custom(async (value) => {
            const user = await prisma.user.findUnique({
                where: { email: value },
            });

            if (user) throw new Error('Email already exists');
        }),

    body('password')
        .isLength({ min: 6 })
        .withMessage('Password min 6 characters'),
];

const validateLogin = [
    body('email').notEmpty(),
    body('password').isLength({ min: 6 }),
];

module.exports = { validateRegister, validateLogin };
