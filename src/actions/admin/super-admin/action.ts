import prisma from "@/db";

export const assignAdmintoAuction = async (auctionId: string, adminId: string) => {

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

        const admin = await prisma.admin.findUnique({
            where: {
                id: adminId,
            },
        });

        if(!admin) {
            return {
                error: "Admin not found"
            }
        }

        await prisma.auction.update({
            where: {
                id: auctionId
            },
            data: {
                adminId
            }
        });


    } catch (error) {
        
    }

}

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

        return auction;
    } catch (error) {
        return {
            error: "An unexpected error occurred",
        };
    }
}

