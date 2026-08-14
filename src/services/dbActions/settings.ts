"use server";

import prisma from "@/db";

export const getUser = async (id: string) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!user) {
      return {
        error: "User not found",
      };
    }
    prisma.$disconnect();
    return user;
  } catch (error) {
    prisma.$disconnect();
    return {
      error: "An unexpected error occurred",
    };
  }
};

export const updateUser = async (id: string, data: any) => {
  try {
    const updatedUser = await prisma.user.update({
      where: {
        id,
      },
      data: {
        ...data,
        dateOfBirth: new Date(data.dateOfBirth),
      },
    });

    prisma.$disconnect();
    return updatedUser;
  } catch (error) {
    prisma.$disconnect();
    return {
      error: "An unexpected error occurred",
    };
  }
};
