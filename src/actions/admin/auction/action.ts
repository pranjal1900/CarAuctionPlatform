"use server"
import prisma from "@/db";
import { AuctionApprovalStatus, AuctionStatus } from "@prisma/client";

export const getAuctions = async () => {
    try {
        const auctions = await prisma.auction.findMany();
        return auctions;
    } catch (error) {
        return {
            error: "An unexpected error occurred",
        };
    }
};

export const getAuction = async (id: string) => {
    try {
        const auction = await prisma.auction.findUnique({
            where: {
                id,
            },
        });

        return auction;
    } catch (error) {
        return {
            error: "An unexpected error occurred",
        };
    }
};

export const updateAuctionStatus = async (id: string, status: string) => {
    try {
        const auction = await prisma.auction.findUnique({
            where: {
                id,
            }
        });

        if(!auction) {
            return {
                error: "Auction not found"
            }
        }

        await prisma.auction.update({
            where: {
                id
            },
            data: {
                approvalStatus: status as AuctionApprovalStatus
            }
        });

        //notification mail

        return auction;
    } catch (error) {
        return {
            error: "An unexpected error occurred",
        };
    }
}



export const isAyuctionOpen = async () => {
    try {
        
        const isAuctionOpen = await prisma.info.findUnique({
            where: {
                id: "1",
            },
        });
        console.log(isAuctionOpen);

        return {
            isAuctionOpen: isAuctionOpen?.isAuctionOpened,
            message: isAuctionOpen?.auctionCloseReason,
        }


    } catch (error) {
        
    }
}