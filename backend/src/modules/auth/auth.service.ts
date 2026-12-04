import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { prisma } from "../../config/database.js";
import { JWT_SECRET } from "../../config/jwt.js";

interface LoginInput {
  email: string;
  password: string;
}

export async function loginUser(data: LoginInput) {
  // 1. Find user by email
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  // 2. Check if user exists
  if (!user) {
    return null;
  }

  // 3. Compare submitted password with stored hash
  const isPasswordValid = await bcrypt.compare(
    data.password,
    user.password
  );

  if (!isPasswordValid) {
    return null;
  }

  // 4. Generate JWT
  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
    },
    JWT_SECRET,
    {
      expiresIn: "15m",
      issuer: "subscription-platform",
      audience: "subscription-platform-api",
    }
  );

  // 5. Return safe user data and token
  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    },
  };
}