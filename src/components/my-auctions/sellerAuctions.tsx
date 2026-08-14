"use client";

import { useRouter } from "next/navigation";
import Auction from "./auction";

const SellerAuctions = ({ data }: { data: any }) => {
  const router = useRouter();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 px-4 md:px-2">
      {data.length > 0 &&
        data.map((item: any, index: number) => (
          <div
            key={index}
            onClick={() => {
              router.push(`/dashboard/my-auctions/${item.id}`);
            }}
            className="w-full"
          >
            <Auction key={item.id} {...item} />
          </div>
        ))}
    </div>
  );
};

export default SellerAuctions;
