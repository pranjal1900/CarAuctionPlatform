"use client"
import React from 'react';
import CarAuctionCard from './auctionCard';

const AuctionList = () => {
  // Auction array data
  const auctionArray = [
    {
      brand: "Toyota",
      model: "Corolla",
      gearType: "Automatic",
      color: "Black",
      kilometer: "10000 km",
      yearModel: "2020",
      operatingType: "Diesel",
      cylinderVolume: "2.0 L",
      fuel: "Benzin",
      effect: "200 hk",
      carRegistrationNo: "AB 12345",
      city: "Oslo",
      status: "ACTIVE",
      initialBid: 100000,
      images: [], // No image
      auctionStartDate: (new Date()).toISOString(), // Start date as current date
      auctionDurationDays: 10
    },
    {
      brand: "Porsche",
      model: "Panamera",
      gearType: "Automatic",
      color: "White",
      kilometer: "67000 km",
      yearModel: "2022",
      operatingType: "Hybrid",
      cylinderVolume: "1.2L",
      fuel: "Electric",
      effect: "300 hp",
      carRegistrationNo: "BS 57894",
      city: "Bergen",
      status: "ACTIVE",
      initialBid: 150000,
      images: ["https://cdn.pixabay.com/photo/2015/01/19/13/51/car-604019_1280.jpg"], // Image available
      auctionStartDate: (new Date()).toISOString(),
      auctionDurationDays: 7
    }
    // Add more auction items as needed
  ];

  return (
    <div className=' flex flex-col gap-6 '>
      
      {auctionArray.map((auction, index) => (
        <CarAuctionCard
          key={index} // Add a unique key for each item
          brand={auction.brand}
          model={auction.model}
          gearType={auction.gearType}
          color={auction.color}
          kilometer={auction.kilometer}
          yearModel={auction.yearModel}
          operatingType={auction.operatingType}
          cylinderVolume={auction.cylinderVolume}
          fuel={auction.fuel}
          effect={auction.effect}
          carRegistrationNo={auction.carRegistrationNo}
          city={auction.city}
          status={auction.status}
          initialBid={auction.initialBid}
          images={auction.images}
          auctionStartDate={auction.auctionStartDate}
          auctionDurationDays={auction.auctionDurationDays}
        />
      ))}
    </div>
  );
};

export default AuctionList;
