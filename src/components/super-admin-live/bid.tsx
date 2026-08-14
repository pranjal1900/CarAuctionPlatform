import React from "react";

const Bid = ({
  bid,
  time,
  index,
}: {
  bid: number;
  time: string;
  index: number;
}) => {
  return (
    <div className="bg-white rounded-lg px-4 py-2 flex justify-between items-center w-full">
      <div className="flex flex-col justify-between">
        <h4 className="text-lg font-medium">
          Bud <span className="text-primaryred">{index+1}</span>
        </h4>
        <p>{new Date(time).toLocaleString()} </p>
      </div>
      <h4 className="text-primaryred text-lg font-bold">{bid} kr</h4>
    </div>
  );
};

export default Bid;
