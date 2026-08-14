"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Label, Pie, PieChart } from "recharts";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { Card, CardContent } from "../ui/card";
import Image from "next/image";
import { getAuctionData } from "@/services/dbActions/adminDashboard";

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  approved: {
    label: "Approved Auctions",
    color: "#F9023B",
  },
  pending: {
    label: "Pending Auctions",
    color: "#DDDDDD",
  },
} satisfies ChartConfig;

const PiechartOpenAuctions = () => {
  const [approvedAuction, setApprovedAuction] = useState<number>(0);
  const [totalAuction, setTotalAuction] = useState<number>(0);

  useEffect(() => {
    const fetchAuction = async () => {
      try {
        const response = await getAuctionData();
        setTotalAuction(response.totalAuctions);
        setApprovedAuction(response.totalAuctionsApproved);
      } catch (error) {
        console.error("Error fetching auction:", error);
      }
    };

    fetchAuction();
  }, []);

  const chartData = useMemo(() => {
    const pendingAuction = totalAuction - approvedAuction;
    return [
      {
        name: "Approved",
        value: approvedAuction,
        fill: chartConfig.approved.color,
      },
      {
        name: "Pending",
        value: pendingAuction,
        fill: chartConfig.pending.color,
      },
    ];
  }, [approvedAuction, totalAuction]);

  const totalVisitors = useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.value, 0);
  }, [chartData]);

  return (
    <Card>
      <CardContent className="p-3">
        <div className="flex">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[200px] basis-[60%]"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                strokeWidth={20}
              >
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-foreground text-lg font-bold"
                          >
                            {totalVisitors.toLocaleString()}
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="flex flex-col justify-between items-end space-y-3 basis-[40%]">
            <HiOutlineDotsHorizontal className="h-8 w-8 text-[#CED0DE]" />
            <h3 className="font-inter text-[#5A5E7C] text-sm font-medium max-w-24">
              Total Approved Auctions
            </h3>
            <Image
              src={"/Vector Smart Object.png"}
              alt="Vector"
              width={60}
              height={25}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PiechartOpenAuctions;
