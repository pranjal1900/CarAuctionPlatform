"use server";
import { verifyJWTToken } from "@/actions/admin/auth/action";
import prisma from "@/db";
import { cookies } from "next/headers";
import flags from "react-phone-number-input/flags";

export const getMyAuctions = async (sellerId: string) => {
  try {
    const auctions = await prisma.auction.findMany({
      where: {
        sellerId,
      },
    });
    return auctions;
  } catch (error) {
    return {
      error: "An unexpected error occurred",
    };
  }
};

export const addAuction = async (data: any) => {
  try {
    console.log("here");
    console.log(data);
    const auction = await prisma.auction.create({
      data,
    });

    return {
      auction,
      success: true,
    };
  } catch (error) {
    return {
      error: "An unexpected error occurred",
      success: false,
    };
  }
};

export const getSoldAuctions = async () => {
  try {
    const cookieStore = cookies();
    const authHeader = cookieStore.get("token");
    if (!authHeader) {
      return {
        success: false,
      };
    }
    const user = await verifyJWTToken(authHeader!.value);
    console.log(user);
    if (!user) {
      return {
        success: false,
      };
      
    }
    const id = user.id;

    const auctions = await prisma.soldAuction.findMany({
      where: {
        sellerId: id,
      },
    });

    return {
      message: "success",
      auctions,
      success: true,
    };
  } catch (error) {
    return {
      message: "not able to fetch sold auctions",
      error,
      success: false,
    };
  }
};
