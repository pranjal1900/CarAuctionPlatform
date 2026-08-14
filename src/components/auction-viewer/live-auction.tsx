"use client";
import { useRouter } from "next/navigation";
import Bid from "@/components/super-admin-live/bid";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import api from "@/helpers/axios/axiosInstance";
import AdminDropdown from "../admin-assigner/adminAssign";
import { set } from "date-fns";
import ImageSlider from "../image-slider/page";
import SellerView from "./seller-view";
import SellerInfoCard from "./seller-details";
import { Edit } from "lucide-react";
import EditAuctionModal from "../edit-auction/page";
import AuctionCountdown from "./circleprogressbar";
import Bidadmin from "../super-admin-live/bidAdmin";
import RejectionReasonModal from "../live-auction/stopAuction";
import AuctionTimePopup from "../live-auction/changeTimeManually";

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
  auctionStartDate: string; // New prop: start date of the auction in ISO format
  auctionDurationDays: number; // New prop: total duration of auction in days
  description: string;
  totalBids: number;
  bids: any[];
  topBid: any;
  auctionId: string;
  pdfUrls: string[];
  approveAuction: () => void;
  rejectAuction: () => void;
  equipment: string[];
  sellerDetails: any;
  auctionData: any;
  changeTimeManually: (date:string) => void;
  stopAuction: (message:string) => void;
  changeAd: () => void;
}

const LiveAuctionView = ({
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
  city,
  status,
  auctionStartDate,
  auctionDurationDays,
  description,
  totalBids,
  bids,
  auctionData,
  topBid,
  auctionId,
  sellerDetails,
  pdfUrls,
  equipment,
  changeTimeManually,
  stopAuction,
  changeAd,
}) => {
  const [remainingTime, setRemainingTime] = useState("");
  const [aucStatus, setAucStatus] = useState(status);

  const [stopAdPopUp, setStopAdPopUp] = useState(false);
  const [changeTimePopUp, setChangeTimePopUp] = useState(false);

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
      setAucStatus("ENDED");
    }
  };

  // Update remaining time every second
  useEffect(() => {
    const timer = setInterval(() => {
      calculateRemainingTime();
    }, 1000);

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


  const handleStopAuction = async (message: string) => {
    try {
      const res = await api.post("/api/admin/auction/stop-auction", {
        message,
      })
    } catch (error) {
      
    }
  }


  return (
    <section className="space-y-4 bg-white pb-6">
      <div className="flex justify-between px-3 pt-10 pb-4">
        <Link href="/">
          <Image src={"/text-logo.png"} alt="Logo" width={300} height={40} />
        </Link>
        <div className="text-center space-y-1">
          <h2 className="text-[40px] font-bold">{brand}</h2>
          <p className="text-base">
            {color} - {gearType} - {model}
          </p>
          <Button className="rounded-full px-8 bg-[#020278] bg-opacity-10 text-navyblue border-navyblue border hover:text-white">
            {carRegistrationNo}
          </Button>
          <p className="text-sm">{city}</p>
        </div>
        <div className="flex items-end">
          <div className="flex flex-col items-end">
            <p className="text-navyblue italic ">
              <span className="font-bold">Auksjonsnr:</span> {auctionId}
            </p>
            <div
              className={`${
                aucStatus === "ACTIVE" ? "bg-green-200" : "bg-red-200"
              } ${
                aucStatus === "ACTIVE" ? "text-green-500" : "text-red-600"
              }  font-semibold w-auto p-2 rounded-sm inline-block text-xl`}
            >
              {aucStatus}
            </div>

            <div className="flex gap-2 mt-2">
              <button
                className="bg-primaryred px-4 py-2 rounded-lg text-white font-bold hover:bg-red-800"
                onClick={() => {
                  setChangeTimePopUp(true);
                }}
              >
                Change time manuelly
              </button>
              <button
                className="bg-primaryred px-4 py-2 rounded-lg text-white font-bold hover:bg-red-800"
                onClick={() => {
                  changeAd();
                }}
              >
                CHANGE ADS
              </button>
              <button
                className="bg-primaryred px-4 py-2 rounded-lg text-white font-bold hover:bg-red-800"
                onClick={() => {
                  setStopAdPopUp(true);
                }}
              >
                STOP ADS
              </button>
            </div>
          </div>
        </div>
      </div>

      {stopAdPopUp && (
        <RejectionReasonModal
          isOpen={stopAdPopUp}
          onClose={() => setStopAdPopUp(false)}
          onSubmit={(message) => {
            stopAuction(message);
          }}
        />
      )}

      {changeTimePopUp && (
        <AuctionTimePopup
          setIsOpenPopup={setChangeTimePopUp}
          onSubmit={(date: string) => {
            changeTimeManually(date);
          }}
        />
      )}

      <ImageSlider images={images} />
      <div className="flex justify-center">
        <div className="basis-[60%]">
          <div className="my-10 flex flex-col items-center">
            <div className="flex items-center gap-x-4">
              <div>
                <Image
                  src={"/auction.png"}
                  width={43}
                  height={42}
                  alt="Auction"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="text-2xl font-bold">Høyeste bud</h2>
                <h2 className="text-3xl text-primaryred font-bold">
                  {topBid} kr
                </h2>
              </div>
            </div>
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
                  <div className=" text-[#717171] text-lg">
                    <div className="flex flex-col-1 gap-4">
                      {equipment.map((item, index) => (
                        <div key={index}>{item}</div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-lg font-bold mb-5 block">
                    <div className="flex gap-4 ">Dokumenter</div>
                  </Label>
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
                </div>

                <div className="border-t border-gray-300"></div>
                <div className="flex justify-center ">
                  <div className="bg-[#E8E8E8] p-4 rounded-lg space-y-6 flex flex-col w-full ">
                    <div className="flex justify-between items-center ">
                      <Label className="text-lg font-bold mb-5 block">
                        BUDHISTORIKK
                      </Label>
                      <span className="text-primaryred">{totalBids} Bud</span>
                    </div>
                    {Array.isArray(bids) && bids && bids.length > 0 ? (
                      bids
                        .sort((a, b) => b.bidAmount - a.bidAmount) // Sort bids by bidAmount in descending order
                        .map((bid, index) => (
                          <Bidadmin
                            key={index}
                            bid={bid.bidAmount}
                            time={bid.createdAt}
                            index={index}
                            buyerId={bid.buyerId}
                          />
                        ))
                    ) : (
                      <p>No bids available</p>
                    )}
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="password">
                <div className=" text-[#717171] text-lg">
                  <div className="flex flex-col-1 gap-4">
                    {equipment.map((item, index) => (
                      <div key={index}>{item}</div>
                    ))}
                  </div>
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
            <div className="rounded-md  p-2 ">
              <div className="text-center">
                {/* <h4 className="text-primaryred text-xl font-bold">
                  Remainig Time
                </h4>
                {aucStatus === "AWAITING_APPROVAL" ? (
                  <p className="text-sm text-[#f09d9d]">Awaiting Approval</p>
                ) : (
                  <p className="text-sm text-[#f09d9d]">{remainingTime}</p>
                )} */}
                <AuctionCountdown
                  auctionStartDate={auctionStartDate}
                  auctionDurationDays={auctionDurationDays}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveAuctionView;
