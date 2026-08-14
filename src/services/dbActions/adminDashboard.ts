"use server";
import prisma from "@/db";
import { startOfWeek, endOfWeek } from "date-fns";

export const getAuctionData = async () => {
  try {
    const totalAuctions = await prisma.auction.count();
    const totalAuctionsApproved = await prisma.auction.count({
      where: {
        approvalStatus: "APPROVED",
      },
    });

    prisma.$disconnect();
    return {
      totalAuctions,
      totalAuctionsApproved,
    };
  } catch (error) {
    prisma.$disconnect();
    console.error("Error fetching auction data:", error);
  }
};

export const getTotalUsers = async () => {
  try {
    const totalUsers = await prisma.user.count();
    const verifiedUsers = await prisma.user.count({
      where: {
        isVerified: true,
      },
    });

    prisma.$disconnect();

    return {
      totalUsers,
      verifiedUsers,
    };
  } catch (error) {
    prisma.$disconnect();
    console.error("Error fetching user data:", error);
  }
};

export const getTotalBids = async () => {
  try {
    const totalBids = await prisma.bid.count();
    prisma.$disconnect();
    return totalBids;
  } catch (error) {
    prisma.$disconnect();
    console.error("Error fetching bid data:", error);
  }
};

export const getWeeklyAuctionDataByDate = async (date: Date) => {
  try {
    // Get the start and end dates of the week
    const start = startOfWeek(date, { weekStartsOn: 1 }); // Monday as the first day of the week
    const end = endOfWeek(date, { weekStartsOn: 1 }); // Sunday as the last day

    // Fetch data for the entire week
    const weeklyAuctions = await prisma.auction.groupBy({
      by: ["createdAt"],
      where: {
        createdAt: {
          gte: start,
          lte: end,
        },
      },
      _count: {
        createdAt: true,
      },
    });

    // Format the response to map each day of the week with the total auctions
    const auctionsByDay = weeklyAuctions.reduce((acc: any, curr: any) => {
      const dayName = curr.createdAt.toLocaleDateString("en-US", {
        weekday: "long",
      });
      acc[dayName] = (acc[dayName] || 0) + curr._count.createdAt;
      return acc;
    }, {});

    const daysOfWeek = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];
    const formattedData = daysOfWeek.map((day) => ({
      name: day,
      total: auctionsByDay[day] || 0,
    }));

    prisma.$disconnect();
    return formattedData;
  } catch (error) {
    prisma.$disconnect();
    console.error("Error fetching weekly auction data:", error);
  }
};
