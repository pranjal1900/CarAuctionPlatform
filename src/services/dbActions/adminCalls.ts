"use server";
import prisma from "@/db";
export const getAdminList = async () => {
  try {
    const users = await prisma.admin.findMany();
    return users;
  } catch (error) {
    console.log("Error fetching users:", error);
  }
};

export const removeAdmin = async (id: string) => {
  try {
    const user = await prisma.admin.delete({
      where: { id },
    });
    return user;
  } catch (error) {
    console.log("error removing user:", error);
  }
};

export const blockUser = async (email: string) => {
  try {
    const user = await prisma.user.update({
      where: { email },
      data: { isVerified: false, notVerifyReason: "Blocked by admin" },
    });

    return user;
  } catch (error) {
    console.log("Error blocking user:", error);
  }
};

export const unBlockUser = async (email: string) => {
  try {
    const user = await prisma.user.update({
      where: { email },
      data: { isVerified: true, notVerifyReason: null },
    });

    return user;
  } catch (error) {
    console.log("Error unblocking user:", error);
  }
};

export const isNotVerified = async (email: string) => {
  try {
    const user = await prisma.user.update({
      where: { email },
      data: { isVerified: false, notVerifyReason: "Not Verified" },
    });

    return user;
  } catch (error) {
    console.log("Error setting user as not verified:", error);
  }
};

export const deleteUser = async (email: string) => {
  try {
    const user = await prisma.user.delete({
      where: { email },
    });

    return user;
  } catch (error) {
    console.log("Error deleting user:", error);
  }
};
