import Image from "next/image";
import React from "react";

const RightContentLogin = () => {
  return (
    <div className="bg-[#06063E] md:w-full lg:w-1/2 h-full hidden lg:block p-0">
      <div className="flex justify-end items-end w-full relative h-full">
        <Image
          src={"/login.png"}
          alt="Toyota Car"
          width={500}
          height={500}
          className=""
        />
      </div>
    </div>
  );
};

export default RightContentLogin;
