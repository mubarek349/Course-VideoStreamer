"use server";
import prisma from "@/lib/db";
import { signupSchema } from "@/lib/zodSchema";
import { z } from "zod";
import { auth } from "../../lib/auth";
import bcrypt from "bcryptjs";

export async function newUser(data: z.infer<typeof signupSchema>) {
  const { username, phone, password } = data;
  const session = await auth();
  if (!session) {
    return {
      message: "Unauthorized",
    };
  }
  // Check if the user already exists
  const existingUser = await prisma.user.findUnique({
    where: { phone },
  });

  if (existingUser) {
    return {
      message: "User already exists with this phone number.",
    };
  }

  // Hash the password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create a new user
  const newUser = await prisma.user.create({
    data: {
      username,
      phone,
      password: hashedPassword,
    },
  });

  return {
    message: "User created successfully!",
  };
}
