import { Label } from "recharts"
import Bid from "../super-admin-live/bid"

export default function Bids ({bids, totalBids}:{
    bids: any[],
    totalBids: number
}) {
    return (
        <div className="bg-[#E8E8E8] p-4 rounded-lg space-y-6">
            <div className="flex justify-between items-center">
              <Label className="text-lg font-bold mb-5 block">
                BUDHISTORIKK
              </Label>
              <span className="text-primaryred">{totalBids} Bud</span>
            </div>
            {Array.isArray(bids) && bids && bids.length > 0 ? (
              bids
                .sort((a, b) => b.bidAmount - a.bidAmount) 
                .map((bid, index) => (
                  <Bid key={index} index={index} bid={bid.bidAmount} time={bid.createdAt} />
                ))
            ) : (
              <p>No bids available</p>
            )}
          </div>
    )
}