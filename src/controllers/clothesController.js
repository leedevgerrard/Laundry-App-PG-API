import express from 'express';

import prisma from '../prismaClient.js';

export const getAllClothes = async (req, res, next) => {
  try {
    const clothes = await prisma.clothes.findMany({
      where: {
        userId: req.userId
      }
    })

    res.status(200).json(clothes);
  } catch (error) {
    next(error)
  }
}

export const getClothesById = async (req, res, next) => {
  try {
    const id = req.params.id;

    const clothes = await prisma.clothes.findUnique({
      where: {
        id: parseInt(id),
        userId: req.userId
      }
    })

    res.status(200).json(clothes);
  } catch (error) {
    next(error);
  }
}

export const addClothes = async (req, res, next) => {
  try {
    const { name } = req.body;

    const clothes = await prisma.clothes.create({
      data: {
        name,
        userId: req.userId
      }
    })

    res.status(201).json(clothes);
  } catch (error) {
    next(error);
  }
}

export const updateClothes = async (req, res, next) => {
  try {
    const id = req.params.id;

    const updatedClothes = await prisma.clothes.update({
      where: {
        id: parseInt(id),
        userId: req.userId
      },
      data: {
        completed: true
      }
    })

    res.status(200).json(updatedClothes);
  } catch (error) {
    next(error);
  }
}

export const deleteClothes = async (req, res, next) => {
  try {
    const id = req.params.id;

    const deletedClothes = await prisma.clothes.delete({
      where: {
        id: parseInt(id),
        userId: req.userId
      }
    })

    res.status(200).json(deletedClothes);
  } catch (error) {
    next(error);
  }
}