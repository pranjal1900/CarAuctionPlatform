import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";

const RightContent = () => {
  return (
    <div className="h-full basis-full lg:basis-1/2 flex items-center justify-center bg-[#06063E] drop-shadow-sm text-white py-40">
      <div className="text-center">
        <h1 className="xl:text-3xl text-2xl 2xl:text-5xl font-roboto font-bold">
          Business
        </h1>
        <p className="font-roboto font-bold my-12">
          We make buying and selling simple for your business
        </p>
        <ul className="font-roboto my-12 disc">
          <li>Dedicated auction advisor.</li>
          <li>Open bid log and documented sales</li>
          <li>FINN.no advertising included</li>
          <li>We help you through the entire sales process</li>
        </ul>

        <Link href="/business-customer-registration">
          <Button className="text-base bg-[#FF003D] 2xl:w-[465px] py-6 mt-6 font-roboto">
            Register as a Business
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default RightContent;
