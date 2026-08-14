"use client";
import { useRouter } from "next/navigation";
import Bid from "@/components/super-admin-live/bid";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import ImageSlider from "../image-slider/page";
import { DivIcon } from "leaflet";

interface CarAuctionCardProps {
  brand: string;
  model: string;
  yearModel: string;
  gearType: string;
  cylinderVolume: string;
  fuel: string;
  status: string;
  color: string;
  kilometer: string;
  operatingType: string;
  effect: string;
  carRegistrationNo: string;
  city: string;
  images: string[];
  pdfUrls: string[];
  auctionStartDate: string; // New prop: start date of the auction in ISO format
  auctionDurationDays: number; // New prop: total duration of auction in days
  description: string;
  equipment: string[];
  totalBids: number;
  bids: any[];
  topBid: any;
  auctionId: string;
  isOwner: boolean;
  isBidAccepted: boolean;
  onAcceptBid: () => void;
  onRejectBid: () => void;
  onPostAgain: () => void;
  onDelivered: () => void;
}

const SellerView: React.FC<CarAuctionCardProps> = ({
  brand,
  model,
  yearModel,
  gearType,
  cylinderVolume,
  fuel,
  color,
  kilometer,
  operatingType,
  effect,
  carRegistrationNo,
  images,
  pdfUrls,
  city,
  status,
  auctionStartDate,
  auctionDurationDays,
  description,
  totalBids,
  bids,
  topBid,
  auctionId,
  isOwner,
  isBidAccepted,
  equipment,
  onAcceptBid,
  onRejectBid,
  onPostAgain,
  onDelivered,
}) => {
  const [remainingTime, setRemainingTime] = useState("");
  const [auctionStatus, setAuctionStatus] = useState(status);
  const router = useRouter();

  const calculateRemainingTime = () => {
    const startDate = new Date(auctionStartDate).getTime();
    const endDate = startDate + auctionDurationDays * 24 * 60 * 60 * 1000; // Add auction duration in ms
    const now = new Date().getTime();
    const timeLeft = endDate - now;

    if (timeLeft > 0) {
      const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

      setRemainingTime(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    } else {
      setRemainingTime("Auction Ended");
      setAuctionStatus("ENDED");
    }
  };

  // Update remaining time every second
  useEffect(() => {
    const timer = setInterval(() => {
      calculateRemainingTime();
    }, 1000);

    // Cleanup the interval on component unmount
    return () => clearInterval(timer);
  }, []);
  const [isLoading, setIsLoading] = useState(false);
  const [downlaodIndex, setDownloadIndex] = useState(null);
  const handleDownload = async (urlS: string, index: number) => {
    const url = urlS;

    try {
      setDownloadIndex(index);
      setIsLoading(true);
      const response = await fetch(url);
      const blob = await response.blob();

      // Create a new Blob with PDF MIME type
      const pdfBlob = new Blob([blob], { type: "application/pdf" });

      // Create a link element and trigger download
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(pdfBlob);
      link.download = `document${index + 1}.pdf`;
      link.click();

      // Clean up
      window.URL.revokeObjectURL(link.href);
      setIsLoading(false);
      setDownloadIndex(null);
    } catch (error) {
      setIsLoading(false);
      setDownloadIndex(null);

      console.error("Download failed:", error);
    } finally {
      setIsLoading(false);
      setDownloadIndex(null);
    }
  };
  return (
    <section className="space-y-4 bg-white pb-6">
      <div className="flex justify-between px-3 pt-10 pb-4">
        <Link href="/">
          <Image src={"/text-logo.png"} alt="Logo" width={300} height={40} />
        </Link>
        <div className="text-center space-y-1">
          <h2 className="text-[40px] font-bold">{brand}</h2>
          <p className="text-base">
            {color} - {effect} - {model}
          </p>
          <Button className="rounded-full px-8 bg-[#020278] bg-opacity-10 text-navyblue border-navyblue border hover:text-white">
            {carRegistrationNo}
          </Button>
          <p className="text-sm">{city}</p>
        </div>
        <div className="flex items-end">
          <div className="flex flex-col items-end gap-2">
            <h2 className="text-navyblue max-w-64 text-right">
              <span className="font-semibold">Selges av:</span>
              <span>Næringsvirksomhet</span>
            </h2>
            <p className="text-navyblue italic">
              <span className="semibold">Auksjonsnr:</span> {auctionId}
            </p>
            <div
              className={`${
                auctionStatus === "ACTIVE" ? "bg-green-200" : "bg-red-200"
              } ${
                auctionStatus === "ACTIVE" ? "text-green-500" : "text-red-600"
              }  font-semibold py-1 px-2 rounded-sm inline-block`}
            >
              {auctionStatus}
            </div>
            {remainingTime === "Auction Ended" ? (
              <button
                className="p-4 font-bold text-white bg-red-400 w-1/8 rounded-sm hover:bg-red-500"
                onClick={onPostAgain}
              >
                Post ut igjen
              </button>
            ) : (
              <div></div>
            )}
            <div className="flex  text-white font-semibold  justify-center items-end  gap-4">
              {isBidAccepted && (
                <div className="">
                  <button
                    className="p-4 bg-blue-300 rounded-sm hover:bg-blue-500"
                    onClick={onDelivered}
                  >
                    Utlevert
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-x-4 justify-center">
        {isBidAccepted && (
          <div>
            <Image src={"/auction.png"} width={43} height={42} alt="Auction" />
          </div>
        )}
        <div className="flex gap-4 ">
          <div className="ml-6 flex flex-col justify-center items-center">
            {isBidAccepted ? (
              <h2 className="text-2xl font-bold">VINNERBUDET</h2>
            ) : (
              <h2 className="text-2xl font-bold">Høyeste bud</h2>
            )}

            <h2 className="text-3xl text-primaryred font-bold">{topBid} kr</h2>
          </div>
        </div>
      </div>
      {bids && bids.length > 0 && auctionStatus !== "ENDED" && (
        <div className="flex  w-full gap-4 text-white font-bold justify-center">
          <div className="flex gap-4 ">
            <div className=" mb-2">
              <button
                className="p-3 w-full px-5 rounded-md bg-green-500 hover:bg-green-700"
                onClick={onAcceptBid}
              >
                Aksepter bud
              </button>
            </div>
            <div>
              <button
                className="p-3 px-10 w-full rounded-md bg-red-500 hover:bg-red-700"
                onClick={onRejectBid}
              >
                Avslå
              </button>
            </div>
          </div>
        </div>
      )}

      <ImageSlider images={images} />
      <div className="flex justify-center">
        <div className="basis-[60%]">
          <div className="my-10 flex flex-col items-center">
            <p className="italic text-navyblue">
              Minstepris ikke oppnådd, men kan fortsatt bli solgt
            </p>
          </div>
          <div className="flex justify-center">
            <Tabs defaultValue="account" className="w-[900px]">
              <TabsList className="border-b-2 border-[#DCDCDC]">
                <TabsTrigger
                  value="account"
                  className="data-[state=active]:border-primaryred px-8"
                >
                  Beskrivelse
                </TabsTrigger>
                <TabsTrigger
                  value="password"
                  className="data-[state=active]:border-primaryred px-8"
                >
                  Utstyr
                </TabsTrigger>
                <TabsTrigger
                  value="dokumenter"
                  className="data-[state=active]:border-primaryred px-8"
                >
                  Dokumenter
                </TabsTrigger>
              </TabsList>
              <TabsContent value="account" className="space-y-6">
                <div className="grid grid-cols-8 gap-4 my-4">
                  <p className="font-medium text-navyblue">Kilometer</p>
                  <p className="text-[#717171]">{kilometer}</p>
                  <p className="font-medium text-navyblue">Årsmodell</p>
                  <p className="text-[#717171]">{yearModel}</p>
                  <p className="font-medium text-navyblue">Girtype</p>
                  <p className="text-[#717171]">{gearType}</p>
                  <p className="font-medium text-navyblue">Sylindervolum</p>
                  <p className="text-[#717171]">{cylinderVolume}</p>
                </div>
                <div className="grid grid-cols-8 gap-4 my-4">
                  <p className="font-medium text-navyblue">Drivstoff</p>
                  <p className="text-[#717171]">{fuel}</p>
                  <p className="font-medium text-navyblue">Effekt</p>
                  <p className="text-[#717171]">{effect}</p>
                  <p className="font-medium text-navyblue">Farge</p>
                  <p className="text-[#717171]">{color}</p>
                  <p className="font-medium text-navyblue">Hjuldrift</p>
                  <p className="text-[#717171]">Front wheel</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-navyblue">
                    Beskrivelse
                  </h4>
                  <p className="text-[#717171] mb-4 font-roboto">
                    {description}
                  </p>
                </div>
                <div>
                  <Label className="text-lg font-bold mb-5 block">Utstyr</Label>
                  <div className=" text-[#717171]">
                    <div className="grid grid-cols-3 space-y-4">
                      {equipment.length > 0 ? (
                        equipment.map((equip, index) => (
                          <div className="" key={index}>
                            <button
                              key={index}
                              type="button"
                              className={`px-5 py-2 border rounded-lg `}
                            >
                              {equip}
                            </button>
                          </div>
                        ))
                      ) : (
                        <div>EquipMent not available</div>
                      )}
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="password">
                <div className="flex gap-4">
                  {equipment.length > 0 ? (
                    equipment.map((equip, index) => (
                      <div className="" key={index}>
                        <button
                          key={index}
                          type="button"
                          className={`px-5 py-2 border rounded-lg `}
                        >
                          {equip}
                        </button>
                      </div>
                    ))
                  ) : (
                    <div>EquipMent not available</div>
                  )}
                </div>
              </TabsContent>
              <TabsContent value="dokumenter">
                <div className="flex gap-4 "></div>
                {pdfUrls.map((pdfUrl, index) => {
                  return (
                    <button
                      key={index}
                      onClick={() => handleDownload(pdfUrl, index)}
                      disabled={isLoading}
                      className="bg-primaryred text-white px-4 py-2 rounded-md mr-4"
                    >
                      {isLoading && downlaodIndex == index
                        ? "Downloading..."
                        : `Download Document ${index + 1}`}
                    </button>
                  );
                })}
              </TabsContent>
            </Tabs>
          </div>
        </div>
        <div className="relative basis-[20%] space-y-6">
          <div className="mb-8">
            <h4 className="font-neulis text-xl text-primaryred mb-3">
              Avsluttes om
            </h4>
            <div className="rounded-md border-2 border-[#EBEBEB] p-2 flex justify-around">
              <div className="text-center">
                <h4 className="text-primaryred text-xl font-bold">
                  Remainig Time
                </h4>
                {status === "AWAITING_APPROVAL" ? (
                  <p className="text-sm text-[#f09d9d]">
                    Awaiting for approval{" "}
                  </p>
                ) : (
                  <p className="text-sm text-[#f09d9d]">{remainingTime}</p>
                )}
              </div>
            </div>
          </div>
          {/* <div className="bg-[#030249] rounded-lg p-3">
            <div className="flex justify-center space-x-4">
              <div className="w-1/2">
                <button
                  className={`${
                    status !== "ACTIVE"
                      ? "bg-gray-500 cursor-not-allowed"
                      : "bg-green-500"
                  } text-white py-3 w-full rounded-lg`}
                  onClick={() => {
                    if (status !== "ACTIVE") {
                      alert("This auction is not active.");
                    } else {
                      router.push(`/dashboard/buyer-live/${auctionId}/bid`);
                    }
                  }}
                  disabled={status !== "ACTIVE"}
                >
                  GI BUD
                </button>
              </div>

              <div className="w-1/2">
                <button
                  className={`${
                    status !== "ACTIVE"
                      ? "bg-gray-500 cursor-not-allowed"
                      : "bg-[#FF003D]"
                  } text-white py-3 w-full rounded-lg`}
                  onClick={() => {
                    if (status !== "ACTIVE") {
                      alert("This auction is not active.");
                    } else {
                      router.push(
                        `/dashboard/buyer-live/${auctionId}/auto-bid`
                      );
                    }
                  }}
                  disabled={status !== "ACTIVE"}
                >
                  GI AUTOBUD
                </button>
              </div>
            </div>
          </div> */}
          <div className="bg-[#E8E8E8] p-4 rounded-lg space-y-3">
            <div className="flex justify-between items-center">
              <Label className="text-lg font-bold mb-2 block">
                BUDHISTORIKK
              </Label>
              <span className="text-primaryred">{totalBids} Bud</span>
            </div>
            {Array.isArray(bids) && bids && bids.length > 0 ? (
              bids
                .sort((a, b) => b.bidAmount - a.bidAmount) // Sort bids by bidAmount in descending order
                .map((bid, index) => (
                  <Bid
                    key={index}
                    bid={bid.bidAmount}
                    time={bid.createdAt}
                    index={index}
                  />
                ))
            ) : (
              <p>No bids available</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SellerView;
