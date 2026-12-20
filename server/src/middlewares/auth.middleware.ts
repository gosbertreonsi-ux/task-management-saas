import {
  Request,
  Response,
  NextFunction,
} from "express";

import jwt from "jsonwebtoken";
import prisma from "../config/database";

import { env } from "../config/env";

import type { AuthUser } from "../types/express";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authorization =
      req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const parts =
      authorization.split(" ");

    if (
      parts.length !== 2 ||
      parts[0] !== "Bearer" ||
      !parts[1]
    ) {
      return res.status(401).json({
        message:
          "Invalid authorization header format",
      });
    }

    const token = parts[1];

    const decoded =
      jwt.verify(
        token,
        env.JWT_SECRET
      ) as AuthUser;

    if (
      !Number.isSafeInteger(decoded.id) || decoded.id <= 0 ||
      !decoded.email ||
      !decoded.role
    ) {
      return res.status(401).json({
        message: "Invalid token payload",
      });
    }

    const account = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, role: true },
    });
    if (!account || account.role?.name !== decoded.role || account.email !== decoded.email) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
    req.user = { id: account.id, email: account.email, role: decoded.role };

    next();
  } catch {

    return res.status(401).json({
      message:
        "Invalid or expired token",
    });
  }
};