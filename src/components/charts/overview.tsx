"use client";

import { getWeeklyAuctionDataByDate } from "@/services/dbActions/adminDashboard";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

export function Overview({ Date }: { Date: Date }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getWeeklyAuctionDataByDate(Date);
        const result = response;
        setData(result);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchData();
  }, [Date]);

  if (loading) {
    return (
      <ResponsiveContainer width="100%" height={350} className="flex justify-center items-center">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickMargin={10}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={true}
          tickFormatter={(value) => `${value}`}
          className=""
        />
        <Bar
          dataKey="total"
          fill="rgb(255, 0, 61)"
          radius={[4, 4, 0, 0]}
          barSize={15}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
