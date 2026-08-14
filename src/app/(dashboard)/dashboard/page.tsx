"use client";
// import { CiCirclePlus } from "react-icons/ci";
// import { FaChevronDown } from "react-icons/fa6";

// import { Overview } from "@/components/charts/overview";
// import PiechartTotal from "@/components/dashboard/piecharts-total";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Tabs, TabsContent } from "@/components/ui/tabs";
// import Image from "next/image";
// import Link from "next/link";
// import { Checkbox } from "@/components/ui/checkbox";

import { useRouter } from "next/navigation";
import { ScrollArea } from "@/components/ui/scroll-area";
import {  useEffect, useState } from "react";

// const navMenu = [
//   {
//     id: 1,
//     title: "Nyeste annonse for godkjenning",
//     icon: "/notification.svg",
//   },
//   {
//     id: 2,
//     title: "Endte auksjoner",
//     icon: "/notification.svg",
//   },
//   {
//     id: 3,
//     title: "Kunde godkjenninger",
//     icon: "/notification.svg",
//   },
// ];

export default function DashboardPage() {

  const router = useRouter();

  useEffect(()=>{
    router.push("/after-login")
  },[])



  return (
    <ScrollArea className="h-full pl-6">
      
    </ScrollArea>
  );
}