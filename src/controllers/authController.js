import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import createHttpError from 'http-errors';

import prisma from '../prismaClient.js';

export const register = async (req, res, next) => {
  const { name, username, password } = req.body;

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  try {
    const user = await prisma.user.create({
      data: {
        name,
        username,
        password: hashedPassword
      }
    })

    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
}

export const login = async (req, res, next) => {
  const { username, password } = req.body;

  try {
    const user = await prisma.user.findUnique({
      where: {
        username: username
      }
    })

    if (!user) {
      const error = createHttpError(404, 'User not found!');
      return next(error);
    }

    const isValidPwd = await bcrypt.compare(password, user.password);
    if (!isValidPwd) {
      const error = createHttpError(401, 'Invalid password!');
      return next(error);
    }

    const accessToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: '24h'
    })

    res.cookie('accessToken', accessToken, {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      sameSite: 'none',
      secure: true
    })

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}