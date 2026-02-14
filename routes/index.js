const express = require('express');
const router = express.Router();

const verifyToken = require('../middlewares/auth');

const registerController = require('../controllers/RegisterController');
const loginController = require('../controllers/LoginController');
const userController = require('../controllers/UserController');

const { validateRegister, validateLogin } = require('../utils/validators/auth');
const validate = require('../utils/validators/validate');

router.get('/test', (req, res) => {
    res.json({ message: 'API OK 🚀' });
});

router.post('/register', validateRegister, validate, registerController.register);
router.post('/login', validateLogin, validate, loginController.login);

router.get('/admin/users', verifyToken, userController.findUsers);

module.exports = router;
