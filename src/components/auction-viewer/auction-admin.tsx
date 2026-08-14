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
import RejectionReasonModal from "./reject-auction";
import pdf from "./pdf.svg";
import Auction from "../my-auctions/auction";
import AuctionDetailsCard from "./auctionDetails";
import formatIsoDateToReadable from "@/services/dateConverter";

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
}

const AdminAuctionView = ({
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
  approveAuction,
  rejectAuction,
}) => {
  const [remainingTime, setRemainingTime] = useState("");
  const [admins, seAdmins] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aucStatus, setAucStatus] = useState(status);
  const [modal, setModal] = useState(false);

  const openModal = () => setModal(true);
  const closeModal = () => setModal(false);

  const [isModalVisible, setIsModalVisible] = useState(false);

  const openModal2 = () => setIsModalVisible(true);
  const closeModal2 = () => setIsModalVisible(false);

  const handleConfirm2 = (message) => {
    rejectAuction(message); // Call the reject auction function with the message
    console.log("Auction Rejected", message);
    closeModal2(); // Close the modal after rejection
  };

  const updateAuction = async (data: any) => {
    try {
      const res = await api.post(
        `/api/admin/auction/${auctionId}/update`,
        data
      );
      if (res.data.success) {
        alert("Auction updated successfully");
      } else {
        alert("Failed to update auction");
      }
    } catch (error) {
      console.error("Error updating auction:", error);
    }
  };

  useEffect(() => {
    const fetchAdmins = async () => {
      setLoading(true);
      try {
        const res = await api.get("/api/admin/admins");
        if (res.data.success) {
          seAdmins(res.data.admins);
          console.log(res.data.admins);
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.log("Error fetching admins:", error);
      }
    };

    fetchAdmins();
  }, []);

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

  const assignAdmin = async (adminId: string) => {
    // Assign admin to the auction
    const res = await api.post(
      `/api/admin/auction/${auctionId}/assign-admin/${adminId}`
    );
    if (res.data.success) {
      alert("Admin assigned successfully");
      // router.push(`/admin/dashboard/`);
    } else {
      alert("Failed to assign admin");
    }
  };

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
    <section className="space-y-4 bg-white pb-6 ">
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
          </div>
        </div>
      </div>

      {aucStatus !== "AWAITING_APPROVAL" ? (
        <div className="flex justify-center items-center gap-4">
          <button
            className="p-4 w-1/6 bg-blue-500 hover:bg-blue-700 text-white font-bold rounded-md"
            onClick={openModal}
          >
            ENDRE ANNONSE
          </button>

          <EditAuctionModal
            defaultValues={auctionData}
            isOpen={modal}
            setIsOpen={setModal}
            onSubmit={(updatedData) => {
              updateAuction(updatedData);
            }}
          />

          <div className="bg-blue-500 hover:bg-blue-700 rounded-lg">
            <AdminDropdown admins={admins} onAdminSelect={assignAdmin} />
          </div>
        </div>
      ) : (
        <div>
          <div className=" flex justify-center items-center gap-5 ">
            <button
              className="p-4 w-1/6 bg-green-500 hover:bg-green-700 text-white font-bold rounded-md"
              onClick={approveAuction}
            >
              GODKJENN AUKSJON
            </button>
            <button
              className="p-4 w-1/6 bg-red-500 hover:bg-red-700 text-white font-bold rounded-md"
              onClick={openModal2}
            >
              AVSLÅ
            </button>
            <div className="">
              <AdminDropdown admins={admins} onAdminSelect={assignAdmin} />
            </div>
            <RejectionReasonModal
              isOpen={isModalVisible}
              onClose={closeModal2}
              onSubmit={handleConfirm2}
            />
            <div className="flex justify-center items-center">
              <button
                className="p-4 bg-blue-500 hover:bg-blue-700 text-white font-bold rounded-md"
                onClick={openModal}
              >
                ENDRE ANNONSE
              </button>

              <EditAuctionModal
                defaultValues={auctionData}
                isOpen={modal}
                setIsOpen={setModal}
                onSubmit={(updatedData) => {
                  updateAuction(updatedData);
                }}
              />
            </div>
          </div>
        </div>
      )}
      <ImageSlider images={images} />
      <div className="flex justify-center gap-4 ml-4 ">
        <div className="basis-[50%]">
          <div className=" flex flex-col items-center">
            <div className="flex items-center gap-x-4"></div>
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
                  <div className="flex gap-4 ">
                  {pdfUrls.map((pdfUrl, index) => {
                    return (
                      // <button
                      //   key={index}
                      //   onClick={() => handleDownload(pdfUrl, index)}
                      //   disabled={isLoading}
                      //   className="bg-primaryred text-white px-4 py-2 rounded-md mr-4"
                      // >
                      //   {isLoading && downlaodIndex == index
                      //     ? "Downloading..."
                      //     : `Download Document ${index + 1}`}
                      // </button>
                      <div className="flex flex-col justify-center" key={index}>

                      <div
                        key={index}
                        onClick={() => handleDownload(pdfUrl, index)}
                        className="bg-gray-300 flex flex-col rounded-lg"
                        >
                        <svg
                          width="47"
                          height="58"
                          viewBox="0 0 47 58"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          >
                          <g opacity="0.36">
                            <path
                              d="M1.90332 7.00508V50.198C1.90332 53.1799 4.32059 55.5972 7.30244 55.5972H39.6972C42.679 55.5972 45.0963 53.1799 45.0963 50.198V18.7266C45.0963 17.2742 44.5106 15.8825 43.4716 14.8667L31.4851 3.14471C30.4764 2.15844 29.1218 1.60613 27.7111 1.60596H7.30244C4.32059 1.60596 1.90332 4.02323 1.90332 7.00508Z"
                              stroke="#FF003D"
                              stroke-width="3"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              />
                            <path
                              d="M28.8984 1.60596V12.4042C28.8984 15.3861 31.3157 17.8033 34.2976 17.8033H45.0958"
                              stroke="#FF003D"
                              stroke-width="3"
                              stroke-linejoin="round"
                              />
                            <path
                              d="M14 30.3291H10.6689V28.5801H14C14.5801 28.5801 15.0488 28.4863 15.4062 28.2988C15.7637 28.1113 16.0244 27.8535 16.1885 27.5254C16.3584 27.1914 16.4434 26.8105 16.4434 26.3828C16.4434 25.9785 16.3584 25.6006 16.1885 25.249C16.0244 24.8916 15.7637 24.6045 15.4062 24.3877C15.0488 24.1709 14.5801 24.0625 14 24.0625H11.3457V35.1016H9.13965V22.3047H14C14.9902 22.3047 15.8311 22.4805 16.5225 22.832C17.2197 23.1777 17.75 23.6582 18.1133 24.2734C18.4766 24.8828 18.6582 25.5801 18.6582 26.3652C18.6582 27.1914 18.4766 27.9004 18.1133 28.4922C17.75 29.084 17.2197 29.5381 16.5225 29.8545C15.8311 30.1709 14.9902 30.3291 14 30.3291ZM24.3535 35.1016H21.6201L21.6377 33.3525H24.3535C25.1445 33.3525 25.8066 33.1797 26.3398 32.834C26.8789 32.4883 27.2832 31.9932 27.5527 31.3486C27.8281 30.7041 27.9658 29.9365 27.9658 29.0459V28.3516C27.9658 27.6602 27.8867 27.0479 27.7285 26.5146C27.5762 25.9814 27.3477 25.5332 27.043 25.1699C26.7441 24.8066 26.375 24.5312 25.9355 24.3438C25.502 24.1562 25.001 24.0625 24.4326 24.0625H21.5674V22.3047H24.4326C25.2822 22.3047 26.0586 22.4482 26.7617 22.7354C27.4648 23.0166 28.0713 23.4238 28.5811 23.957C29.0967 24.4902 29.4922 25.1289 29.7676 25.873C30.043 26.6172 30.1807 27.4492 30.1807 28.3691V29.0459C30.1807 29.9658 30.043 30.7979 29.7676 31.542C29.4922 32.2861 29.0967 32.9248 28.5811 33.458C28.0654 33.9854 27.4502 34.3926 26.7354 34.6797C26.0264 34.9609 25.2324 35.1016 24.3535 35.1016ZM22.8418 22.3047V35.1016H20.6357V22.3047H22.8418ZM34.6016 22.3047V35.1016H32.3955V22.3047H34.6016ZM39.8223 27.9033V29.6523H34.0391V27.9033H39.8223ZM40.5518 22.3047V24.0625H34.0391V22.3047H40.5518Z"
                              fill="#FF003D"
                              />
                          </g>
                        </svg>
                      </div>
                        legal
                  </div>
                    );
                  })}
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

                <div className="flex gap-4 ">
                  {pdfUrls.map((pdfUrl, index) => {
                    return (
                      // <button
                      //   key={index}
                      //   onClick={() => handleDownload(pdfUrl, index)}
                      //   disabled={isLoading}
                      //   className="bg-primaryred text-white px-4 py-2 rounded-md mr-4"
                      // >
                      //   {isLoading && downlaodIndex == index
                      //     ? "Downloading..."
                      //     : `Download Document ${index + 1}`}
                      // </button>
                      <div key={index}>

                      <div
                        key={index}
                        onClick={() => handleDownload(pdfUrl, index)}
                        className="bg-gray-300 flex flex-col rounded-lg"
                        >
                        <svg
                          width="47"
                          height="58"
                          viewBox="0 0 47 58"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          >
                          <g opacity="0.36">
                            <path
                              d="M1.90332 7.00508V50.198C1.90332 53.1799 4.32059 55.5972 7.30244 55.5972H39.6972C42.679 55.5972 45.0963 53.1799 45.0963 50.198V18.7266C45.0963 17.2742 44.5106 15.8825 43.4716 14.8667L31.4851 3.14471C30.4764 2.15844 29.1218 1.60613 27.7111 1.60596H7.30244C4.32059 1.60596 1.90332 4.02323 1.90332 7.00508Z"
                              stroke="#FF003D"
                              stroke-width="3"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              />
                            <path
                              d="M28.8984 1.60596V12.4042C28.8984 15.3861 31.3157 17.8033 34.2976 17.8033H45.0958"
                              stroke="#FF003D"
                              stroke-width="3"
                              stroke-linejoin="round"
                              />
                            <path
                              d="M14 30.3291H10.6689V28.5801H14C14.5801 28.5801 15.0488 28.4863 15.4062 28.2988C15.7637 28.1113 16.0244 27.8535 16.1885 27.5254C16.3584 27.1914 16.4434 26.8105 16.4434 26.3828C16.4434 25.9785 16.3584 25.6006 16.1885 25.249C16.0244 24.8916 15.7637 24.6045 15.4062 24.3877C15.0488 24.1709 14.5801 24.0625 14 24.0625H11.3457V35.1016H9.13965V22.3047H14C14.9902 22.3047 15.8311 22.4805 16.5225 22.832C17.2197 23.1777 17.75 23.6582 18.1133 24.2734C18.4766 24.8828 18.6582 25.5801 18.6582 26.3652C18.6582 27.1914 18.4766 27.9004 18.1133 28.4922C17.75 29.084 17.2197 29.5381 16.5225 29.8545C15.8311 30.1709 14.9902 30.3291 14 30.3291ZM24.3535 35.1016H21.6201L21.6377 33.3525H24.3535C25.1445 33.3525 25.8066 33.1797 26.3398 32.834C26.8789 32.4883 27.2832 31.9932 27.5527 31.3486C27.8281 30.7041 27.9658 29.9365 27.9658 29.0459V28.3516C27.9658 27.6602 27.8867 27.0479 27.7285 26.5146C27.5762 25.9814 27.3477 25.5332 27.043 25.1699C26.7441 24.8066 26.375 24.5312 25.9355 24.3438C25.502 24.1562 25.001 24.0625 24.4326 24.0625H21.5674V22.3047H24.4326C25.2822 22.3047 26.0586 22.4482 26.7617 22.7354C27.4648 23.0166 28.0713 23.4238 28.5811 23.957C29.0967 24.4902 29.4922 25.1289 29.7676 25.873C30.043 26.6172 30.1807 27.4492 30.1807 28.3691V29.0459C30.1807 29.9658 30.043 30.7979 29.7676 31.542C29.4922 32.2861 29.0967 32.9248 28.5811 33.458C28.0654 33.9854 27.4502 34.3926 26.7354 34.6797C26.0264 34.9609 25.2324 35.1016 24.3535 35.1016ZM22.8418 22.3047V35.1016H20.6357V22.3047H22.8418ZM34.6016 22.3047V35.1016H32.3955V22.3047H34.6016ZM39.8223 27.9033V29.6523H34.0391V27.9033H39.8223ZM40.5518 22.3047V24.0625H34.0391V22.3047H40.5518Z"
                              fill="#FF003D"
                              />
                          </g>
                        </svg>
                      </div>
                        legal
                  </div>
                    );
                  })}
                </div>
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
                {aucStatus === "AWAITING_APPROVAL" ? (
                  <p className="text-sm text-[#f09d9d]">Awaiting Approval</p>
                ) : (
                  <p className="text-sm text-[#f09d9d]">{remainingTime}</p>
                )}
              </div>
            </div>
          </div>
          {sellerDetails && (
            <SellerInfoCard
              name={sellerDetails.name}
              address={sellerDetails.address}
              city={sellerDetails.city}
              postalCode={sellerDetails.postalNo}
              email={sellerDetails.email}
              phone={sellerDetails.contactNo}
              adminName={sellerDetails.adminName}
            />
          )}

          {auctionData && (
            <AuctionDetailsCard auctionFee={auctionData.auctionFee} minPrice={auctionData.minimumPrice} auctionTime={formatIsoDateToReadable(auctionData.createdAt)} advisorName={auctionData.adminName} sellingAs={auctionData.auctionFolderName} minIncrement={auctionData.minimumBid}  />
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminAuctionView;
