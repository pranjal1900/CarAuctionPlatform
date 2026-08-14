import Image from "next/image";
import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";

const LeftContent = () => {
  return (
    <div className="w-full basis-full lg:basis-1/2 relative">
      <Link href="/">
        <Image
          className="ml-[133px] mt-[28px] lg:fixed"
          src={"/logo.png"}
          alt="Car Auction Platform Logo"
          width={300}
          height={57}
        />
      </Link>
      <div className="h-full flex items-center justify-center py-32 lg:py-0">
        <div className="text-center">
          <h1 className="text-navyblue xl:text-3xl text-2xl 2xl:text-5xl font-roboto font-bold">
            Private
          </h1>
          <p className="text-navyblue font-roboto font-bold my-12">
            Get started quickly with buying and selling with us!
          </p>
          <ul className="text-navyblue font-roboto mb-12">
            <li>Free selling during promotional period</li>
            <li>FINN.no advertising included</li>
            <li>Secure payment solution</li>
            <li>No haggling or hassle</li>
          </ul>

          <Link href="/private-registration">
            <Button className="text-base font-roboto bg-[#FF003D] 2xl:w-[465px] py-6 mt-6">
              Register as a Private Individual
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LeftContent;
