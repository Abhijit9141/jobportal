const express = require('express');
const router = express.Router();
const userController = require('../Controller/userController')
const authController = require('../Controller/authController')

router.route('/signup').post(authController.signUp);
router.route('/signin').post(authController.signIn);

module.exports = router;