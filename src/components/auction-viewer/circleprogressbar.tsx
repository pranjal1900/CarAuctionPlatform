import React, { useState, useEffect } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const AuctionCountdown = ({ auctionStartDate, auctionDurationDays }) => {
  const [remainingTime, setRemainingTime] = useState("");
  const [progress, setProgress] = useState(0);
  const [aucStatus, setAucStatus] = useState("LIVE");

  // Function to calculate remaining time and update progress
  const calculateRemainingTime = () => {
    const startDate = new Date(auctionStartDate).getTime();
    const endDate = startDate + auctionDurationDays * 24 * 60 * 60 * 1000; // Auction end time in ms
    const now = new Date().getTime();
    const timeLeft = endDate - now;

    if (timeLeft > 0) {
      const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

      setRemainingTime(`${days}d ${hours}h ${minutes}m ${seconds}s`);

      // Calculate progress percentage
      const totalAuctionTime = auctionDurationDays * 24 * 60 * 60 * 1000;
      const progressPercentage = ((totalAuctionTime - timeLeft) / totalAuctionTime) * 100;
      setProgress(progressPercentage);
    } else {
      setRemainingTime("Auction Ended");
      setAucStatus("ENDED");
    }
  };

  useEffect(() => {
    const timer = setInterval(calculateRemainingTime, 1000);
    return () => clearInterval(timer); // Cleanup on unmount
  }, []);

  return (
    <div className="flex flex-col items-center">
      {/* Circle Progress Bar */}
      <div className="w-48 h-48 mb-6">
        <CircularProgressbar
          value={progress}
          text={`LIVE NOW`}
          
          styles={buildStyles({
            pathColor: `rgba(255, 99, 71, ${progress / 100})`,
            textColor: "#000",
            trailColor: "#d6d6d6",
            textSize: "16px",
          })}
        />
      </div>

      {/* Countdown Text */}
      <div className="text-center">
        
        <p className="text-red-600 font-semibold">Avsluttes om</p>
        <p className="text-lg font-medium">{remainingTime}</p>
      </div>

      {/* Auction Status */}
      <p className={`mt-4 text-xl ${aucStatus === "ENDED" ? "text-red-500" : "text-green-500"}`}>
        {aucStatus === "ENDED" ? "Auction Ended" : null}
      </p>
    </div>
  );
};

export default AuctionCountdown;
