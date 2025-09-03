import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import prisma from '../prismaClient.js';

export const register = async (req, res) => {
  const { username, password } = req.body;

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  try {
    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword
      }
    })

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: '24h'
    })
    res.status(201).json({ token });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({message: 'error gara2 trycatch di authController.js'});
  }
}

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await prisma.user.findUnique({
      where: {
        username: username
      }
    })

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isValidPwd = bcrypt.compare(password, user.password);
    if (!isValidPwd) {
      return res.status(401).json({ message: 'Invalid password!' });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: '24h'
    })
    res.status(200).json({ token });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: 'Error di login di authController.js' });
  }
}