import ContactUs from "@/components/homepage/contact-us";
import CountAchievementSection from "@/components/homepage/count-achievement-section";
import HeroSection from "@/components/homepage/hero-section";
import ProductSliders from "@/components/homepage/product-sliders";
import React from "react";

import prisma from "@/db";

export const dynamic = "force-dynamic";

const InfoSenter = async () => {
  const auctions = await prisma.auction.findMany({
    where: {
      status: "ACTIVE",
    },
    take: 10,
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      bids: true,
    }
  });

  return (
    <div>
      <HeroSection />
      <CountAchievementSection />
      <ProductSliders auctions={auctions} />
      <div
        className="relative z-10 w-full h-64 hidden sm:block"
        style={{
          background: "url('/home-bg-mobile-2.png') no-repeat",
          backgroundPositionY: "-200%",
        }}
      />
      <ContactUs />
    </div>
  );
};

export default InfoSenter;
