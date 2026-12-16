const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const AppError = require('../utils/AppError');
const config = require('../config/env');

const createToken = (userId) => jwt.sign(
  { id: userId },
  config.jwtSecret,
  { expiresIn: '1d' },
);

const register = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return next(new AppError('This email is already registered.', 409));
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
    });

    const token = createToken(user._id);

    return res.status(201).json({
      status: 'success',
      message: 'Account created successfully.',
      data: {
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
        },
        token,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return next(new AppError('This email is already registered.', 409));
    }

    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return next(new AppError('Invalid email or password.', 401));
    }

    const passwordIsValid = await bcrypt.compare(
      password,
      user.password,
    );

    if (!passwordIsValid) {
      return next(new AppError('Invalid email or password.', 401));
    }

    const token = createToken(user._id);

    return res.status(200).json({
      status: 'success',
      message: 'Login successful.',
      data: {
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
        },
        token,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select(
      'fullName email',
    );

    if (!user) {
      return next(new AppError('User not found.', 404));
    }

    return res.status(200).json({
      status: 'success',
      data: {
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
        },
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  register,
  login,
  getMe,
};
