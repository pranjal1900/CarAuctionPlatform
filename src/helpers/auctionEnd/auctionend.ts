export async function checkAuctionEnd(auctionTime: string, createdAt: Date) {
    const now = new Date();
  
    const days = parseInt(auctionTime, 10);
  
    const auctionEndDate = new Date(createdAt);
    auctionEndDate.setDate(auctionEndDate.getDate() + days);
  
    const isAuctionEnded = now > auctionEndDate;
  
    return isAuctionEnded;
}
  