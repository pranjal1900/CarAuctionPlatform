import React from 'react';

interface AuctionDetailsCardProps {
  auctionFee: string;
  minPrice: string;
  auctionTime: string;
  advisorName: string;
  sellingAs: string;
  minIncrement: string;
}

const AuctionDetailsCard: React.FC<AuctionDetailsCardProps> = ({
  auctionFee,
  minPrice,
  auctionTime,
  advisorName,
  sellingAs,
  minIncrement
}) => {
  return (
    <div className="border border-gray-300 rounded-lg p-6 w-full max-w-sm bg-gray-50 shadow-md">
      <div className="flex flex-col gap-y-4">
        {/* Auksjonsgebyr */}
        <div className="flex justify-between">
          <span className="text-lg font-bold text-gray-700">Auksjonsgebyr</span>
          <span className="text-lg font-bold text-red-500">{auctionFee}</span>
        </div>

        {/* Minimum pris */}
        <div className="flex justify-between">
          <span className="text-lg font-bold text-gray-700">Minimum pris</span>
          <span className="text-lg font-bold text-red-500">{minPrice}</span>
        </div>

        {/* Auksjonstid */}
        <div className="flex justify-between">
          <span className="text-lg font-bold text-gray-700">Auksjonstid</span>
          <span className="text-lg font-bold text-red-500">{auctionTime}</span>
        </div>

        {/* Rådgiver */}
        <div className="flex justify-between">
          <span className="text-lg font-bold text-gray-700">Rådgiver</span>
          <span className="text-lg font-bold text-red-500">{advisorName}</span>
        </div>

        {/* Selges som */}
        <div className="flex justify-between">
          <span className="text-lg font-bold text-gray-700">Selges som</span>
          <span className="text-sm font-bold text-blue-600">{sellingAs}</span>
        </div>

        {/* Minste budøkning */}
        <div className="flex justify-between">
          <span className="text-lg font-bold text-gray-700">Minste budøkning</span>
          <span className="text-lg font-bold text-red-500">{minIncrement}</span>
        </div>
      </div>
    </div>
  );
};

export default AuctionDetailsCard;
