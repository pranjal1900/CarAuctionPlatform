"use client";
import { CiCirclePlus } from "react-icons/ci";
import { FaChevronDown } from "react-icons/fa6";

import { Overview } from "@/components/charts/overview";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { cookies } from "next/headers";
import PiechartTotalUsers from "@/components/dashboard/piecharts-total-users";
import PiechartTotalBids from "@/components/dashboard/piecharts-total-bids";
import PiechartOpenAuctions from "@/components/dashboard/piecharts-open-auctions";
import { User } from "lucide-react";
import Modal from "@/components/modal/page";
import QuilTextEditor from "@/components/text-editor/quil-text-editor";

const navMenu = [
  {
    id: 1,
    title: "Nyeste annonse for godkjenning",
    icon: "/notification.svg",
  },
  {
    id: 2,
    title: "Endte auksjoner",
    icon: "/notification.svg",
  },
  {
    id: 3,
    title: "Kunde godkjenninger",
    icon: "/notification.svg",
  },
];

export default function DashboardPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const [checked, setChecked] = useState(false);

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    Id: "",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState("Reason for closing auction..."); // Default empty content for the editor

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSaveMessage = () => {
    console.log("Message saved:", message); // Save the message or update the state accordingly
    setIsModalOpen(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (typeof window === undefined) return;
        const user = JSON.parse(localStorage.getItem("adminUser") || "");
        setUserData(user);

        if (user === null || user === undefined || user === "") {
          window.location.href = "/admin/auth/login";
        }

        const response = await fetch("/api/admin/auction/stop-auction", {
          method: "GET",
        });
        const data = await response.json();
        setChecked(!data.isAuctionOpened);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const handleCheckboxClick = async () => {
    // API call when checkbox is clicked
    try {
      const newCheckedState = !checked;
      setChecked(newCheckedState);

      const response = await fetch("/api/admin/auction/stop-auction", {
        method: "POST", // or GET depending on your API
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          checked: newCheckedState, // Send the checkbox state if needed
          message: message,
        }),
      });

      const data = await response.json();
      if (data.success) {
        alert("Auction stopped successfully");
        console.log("Success:", data);
      } else {
        alert("Auction Activated");
        console.error("Failed:", data);
      }
    } catch (error) {
      console.error("Error making API call:", error);
    }
  };

  return (
    <ScrollArea className="h-full pl-6">
      <div className="flex-1 space-y-10 p-4 md:p-8 pt-6">
        <div className="flex flex-col md:flex-row justify-center gap-x-4">
          {navMenu.map(({ id, title, icon }) => (
            <Fragment key={id}>
              <div className="flex gap-x-3 items-center">
                <p className="text-lg text-navyblue">{title}</p>
                <Image src={icon} width={23} height={23} alt={title} />
              </div>
            </Fragment>
          ))}
        </div>
        <div className="flex flex-col-reverse gap-y-6 md:gap-y-0 md:flex-row items-start md:items-center justify-between">
          <h2 className="text-xl md:text-3xl font-bold tracking-tight font-neulis">
            Dashboard
          </h2>
          <div className="flex gap-x-4 justify-center items-center">
            <p className="text-[#0B5F7C] font-roboto font-medium">
              Loggin as: {userData.name}
            </p>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full "
                >
                  <Avatar className="h-16 w-16 flex justify-center items-center">
                    <User className="h-8 w-8" color="#09617C" />
                  </Avatar>
                  <FaChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {userData.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {userData.name}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  {/* <DropdownMenuItem>
                    <Link href={"/dashboard/profile"}>Profile</Link>
                  </DropdownMenuItem> */}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    localStorage.removeItem("adminUser");

                    window.location.href = "/admin/auth/login";
                  }}
                >
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              <PiechartTotalUsers />
              <PiechartTotalBids />
              <PiechartOpenAuctions />
            </div>
            <div className="flex flex-col gap-y-6 md:gap-y-0 md:flex-row gap-x-6 md:justify-between">
              <Card className="basis-full md:basis-[80%]">
                <CardHeader>
                  <CardTitle>Weekly Traffic Statistics</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                  <Overview Date={date} />
                </CardContent>
              </Card>
              <div className="">
                <Card className="basis-full md:basis-[20%] font-inter text-center">
                  <CardHeader>
                    <h1 className="text-xl">Filter By Date</h1>
                  </CardHeader>
                  <CardContent className="flex justify-center">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      className="rounded-md"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        <div className="flex flex-col md:flex-row gap-y-4 md:gap-x-6 justify-end">
          <Card className="bg-white px-4 py-2">
            <CardHeader>
              <div className="flex items-center gap-x-6">
                <Image
                  src={"/stop-palm-svgrepo-com.svg"}
                  width={48}
                  height={53}
                  alt="Stop-palm"
                />
                <div className="flex items-start gap-x-2">
                  <Checkbox
                    className="mt-2"
                    checked={checked}
                    onClick={handleCheckboxClick}
                  />
                  <p className="text-lg font-roboto text-navyblue max-w-60">
                    Deactivate functionto post auction
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p>Add message that will show up in seller section</p>
              <Button onClick={handleOpenModal}>Add Message</Button>
            </CardContent>
          </Card>
          {/* <Card className="bg-white px-10 py-2 rounded">
            <CardHeader>
              <div className="flex items-center gap-x-10">
                <Image
                  src={"/icons 5.png"}
                  width={48}
                  height={53}
                  alt="Stop-palm"
                />
                <p className="text-lg font-roboto text-navyblue max-w-40">
                  Ny bruker
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant={"outline"} className="space-x-4">
                <span>Lagg ny bruker</span>{" "}
                <CiCirclePlus className="mr-2 h-6 w-6" />
              </Button>
            </CardContent>
          </Card> */}
        </div>

          {isModalOpen && (
          <Modal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onSave={handleSaveMessage}
            message={message}
            setMessage={setMessage}
          >
          </Modal>
        )}
      </div>
    </ScrollArea>
  );
}
