import prisma from "@/db";
import { AuctionStatus } from "@prisma/client";

export const getAuctions = async () => {
    try {
        const auctions = await prisma.auction.findMany();
        return auctions;
    } catch (error) {
        return {
            error: "An unexpected error occurred",
        };
    }
}

export const getAuction = async (id: string) => {
    try {
        const auction = await prisma.auction.findUnique({
            where: {
                id,
            },
        });

        if(!auction) {
            return {
                error: "Auction not found"
            }
        }

        return auction;
    } catch (error) {
        return {
            error: "An unexpected error occurred",
        };
    }
}

export const placeBid = async (auctionId: string, buyerId: string, amount: number) => {
    
    try {
        
        const auction = await prisma.auction.findUnique({
            where: {
                id: auctionId,
            },
        });

        if(!auction) {
            return {
                error: "Auction not found"
            }
        }

        if(auction.status !== AuctionStatus.ACTIVE) {
            return {
                error: "Auction is not active"
            }
        }

        if(auction.sellerId === buyerId) {
            return {
                error: "You can't bid on your own auction"
            }
        }


        if(auction.topBid!=null && auction.topBid >= amount) {
            return {
                error: "Bid amount is too low"
            }
        }

        await prisma.auction.update({
            where: {
                id: auctionId,
            },
            data: {
                topBid: amount,
                buyerId,
            },
        });

        await prisma.bid.create({
            data: {
                auctionId,
                buyerId,
                bidAmount: amount,
            },
        });

        return {
            message: "Bid placed successfully"
        }


    } catch (error) {
        
        return {
            error: "An unexpected error occurred",
        };
    }
}

