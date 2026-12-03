
import bcrypt from "bcrypt";
import { prisma } from "../../config/database.js";

interface CreateUserInput {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export async function createUser(data: CreateUserInput) {
  // Hash the user's password
  const hashedPassword = await bcrypt.hash(data.password, 12);

  // Save the user in PostgreSQL
  const user = await prisma.user.create({
    data: {
      email: data.email,
      password: hashedPassword,
      firstName: data.firstName,
      lastName: data.lastName,
    },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      createdAt: true,
    },
  });

  return user;
}

export async function getUsers() {
  return prisma.user.findMany({
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      createdAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      createdAt: true,
    },
  });
}
