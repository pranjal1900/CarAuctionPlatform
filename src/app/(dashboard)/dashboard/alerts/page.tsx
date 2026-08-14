"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import api from "@/helpers/axios/axiosInstance";
import Link from "next/link";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";

const EndOfAuctions = () => {
  const [alerts, setAlerts] = useState<[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const f = async () => {
      setLoading(true);
      const res = await api.get("/api/user/alerts");
      const data = res.data;
      console.log(data);
      setLoading(false);
      setAlerts(data.alerts.alerts);
    };
    f();
  }, []);

  if (loading)
    return (
      <div className="w-full h-full flex justify-center items-center">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );

  return (
    <ScrollArea className="h-full bg-white pl-6 rounded-2xl">
      <div className="flex-1 space-y-20 p-4 md:p-8 pt-6">
        <div className="flex justify-end">
          <Link href="/dashboard/new-auction">
            <Button className="bg-[#FF003D] px-10">Ny auksjon</Button>
          </Link>
        </div>
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-normal tracking-tight font-neulis">
            Varsler
          </h2>
        </div>

        <div className="space-y-8 mt-14">
          {alerts && alerts.length > 0 ? (
            alerts.map((alert, index) => (
              <Alert className="bg-[#EFEFEF] px-8" key={index}>
                <AlertDescription className="font-roboto text-sm font-medium md:text-base lg:text-lg text-black">
                  {alert}
                </AlertDescription>
              </Alert>
            ))
          ) : (
            <div className="flex justify-center items-center w-full h-96">
              <h1 className="text-xl">Ingen varsler</h1>
            </div>
          )}
        </div>
      </div>
    </ScrollArea>
  );
};

export default EndOfAuctions;
