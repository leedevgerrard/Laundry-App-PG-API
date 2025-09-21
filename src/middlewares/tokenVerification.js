import createHttpError from "http-errors";
import jwt from 'jsonwebtoken';

export const tokenVerification = async (req, res, next) => {
  try {
    const { accessToken } = req.cookies;

    if (!accessToken) {
      const error = createHttpError(401, 'Please provide token!');
      return next(error);
    }

    const decodedToken = jwt.verify(accessToken, process.env.JWT_SECRET);

    if (!decodedToken) {
      const error = createHttpError(401, "Decodedtoken error");
      return next(error);
    }

    req.userId = decodedToken.id;
    next();
  } catch (error) {
    const err = createHttpError(401, 'Invalid Token!');
    next(err);
  }
}