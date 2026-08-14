"use client";
import Sidebar from "@/components/ui/sidebar";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation"; // Use next/navigation for path
import api from "@/helpers/axios/axiosInstance";

const AdminDashboardPage = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname(); // Get the current path

  // Define paths where the sidebar should not be shown
  const noSidebarRoutes = ["/dashboard/buyer-live/[auctionId]"];

  // Check if the current path matches the dynamic route
  const showSidebar = !noSidebarRoutes.some((route) =>
    pathname.startsWith(route.replace("[auctionId]", ""))
  );

  // const [admin, setGetAdminDetails] = useState<any>(null);

  // useEffect(() => {
  //   getAdminDetails();
  // }, []);

  // const getAdminDetails = async () => { 
  //   const res = await api.get("/api/user/me");
  //   const data = res.data;
  //   setGetAdminDetails(data);
  // }

  return (
    <div className="flex h-screen overflow-hidden font-roboto bg-[#E9E9E9]">
      {showSidebar && (
        <Sidebar className="w-1/6 hidden md:block bg-navyblue font-roboto" />
      )}
      <main className="flex-1 overflow-x-hidden overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export default AdminDashboardPage;
