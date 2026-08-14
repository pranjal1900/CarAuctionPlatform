"use client";

import { FaChevronDown } from "react-icons/fa6";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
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
import Link from "next/link";
import { InputButton } from "@/components/ui/input-button";
import { Search, User } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import UserProfile from "@/components/notfication/user";
import { use, useEffect, useState } from "react";
import axios from "axios";
import BusinessProfile from "@/components/notfication/business-User";
import ClipLoader from "react-spinners/ClipLoader";
import { getAdminList } from "@/services/dbActions/adminCalls";

const Notification = () => {
  const [users, setUsers] = useState<any[]>([]); // Store users in state
  const [businessUsers, setBusinessUsers] = useState<any[]>([]); // Store business users in state
  const [loading, setLoading] = useState<boolean>(true);
  const [searchInput, setSearchInput] = useState<string>(""); // State for search input
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    Id: "",
  });
  const [adminList, setAdminList] = useState<any[]>([]);

  const fetchAdmins = async () => {
    try {
      const res = await getAdminList();
      const data = res;
      if (data) {
        setAdminList(data || []);
      } else {
        console.log("Failed to fetch admins");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        if (typeof window === undefined) return;
        const user = JSON.parse(localStorage.getItem("adminUser") || "");
        setUserData(user);
        const res = await fetch("/api/admin/user", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();
        setUsers(data.privateUsers);
        setBusinessUsers(data.businessUsers);
        setLoading(false);
      } catch (error) {
        console.log("Error fetching users:", error);
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleClick = async (email: string, adminEmail: string) => {
    console.log("User email:", email);
    try {
      const response = await axios.post(
        "/api/admin/user",
        { email, adminEmail }, // Request body as JSON
        {
          headers: {
            "Content-Type": "application/json", // Specify content type as JSON
          },
        }
      );

      if (response.data.success) {
        console.log("Action was successful:", response.data);
        // Remove user from state
        setUsers((prevUsers) =>
          prevUsers.filter((user) => user.email !== email)
        );
      } else {
        console.error("Action failed:", response.data.error);
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  // Filter logic to search by userId, name, or email
  const filteredUsers = users.filter((user) => {
    const searchLower = searchInput.toLowerCase();
    return (
      user.name.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower) ||
      user.id.toLowerCase().includes(searchLower) ||
      user.phoneNumber.toLowerCase().includes(searchLower)
    );
  });

  const filteredBusinessUsers = businessUsers.filter((businessUser) => {
    const searchLower = searchInput.toLowerCase();
    
    return (
      (businessUser.name && businessUser.name.toLowerCase().includes(searchLower)) ||
      (businessUser.email && businessUser.email.toLowerCase().includes(searchLower)) ||
      (businessUser.organizationNo && businessUser.organizationNo.toLowerCase().includes(searchLower)) ||
      (businessUser.phoneNumber && businessUser.phoneNumber.toLowerCase().includes(searchLower))
    );
  });
  

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  return (
    <ScrollArea className="h-full bg-white pl-6">
      <div className="flex-1 space-y-10 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight font-neulis">
            Nye godkjenninger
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
                      {userData.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Link href={"/dashboard/profile"}>Profile</Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    localStorage.removeItem("adminUser");

                    window.location.href = "/admin/login";
                  }}
                >
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="">
          <div className="md:max-w-lg mx-auto">
            <InputButton
              endIcon={Search}
              placeholder="Organisasjonsnr / Bedriftsnavn / Navn/ Telefon nr"
              value={searchInput} // Bind search input value
              onChange={(e) => setSearchInput(e.target.value)} // Update search input state
              className="border-black border rounded-full py-7 px-6 text-black"
            />
          </div>
          <Separator className="my-4 bg-[#EEEEEE]" />
          <div className="space-y-10 mt-10">
            {filteredUsers.map((user, index) => (
              <div key={index}>
                <UserProfile
                  key={user.id}
                  name={user.name}
                  dateOfBirth={user.dateOfBirth}
                  email={user.email}
                  phoneNumber={user.phoneNumber}
                  address={user.address}
                  city={user.city}
                  postalNo={user.postalNo}
                  onClick={(adminEmail) => handleClick(user.email, adminEmail)}
                  createdAt={user.createdAt} // Pass the email here
                  adminList={adminList}
                />
              </div>
            ))}

            {filteredBusinessUsers.map((businessUser, index) => (
              <div key={index}>
                <BusinessProfile
                  key={businessUser.id}
                  dateOfBirth={businessUser.dateOfBirth}
                  email={businessUser.email}
                  phoneNumber={businessUser.phoneNumber}
                  address={businessUser.address}
                  city={businessUser.city}
                  postalNo={businessUser.postalNo}
                  onClick={(adminEmail) => handleClick(businessUser.email, adminEmail)}
                  createdAt={businessUser.createdAt} // Pass the email here
                  companyName={businessUser.companyName}
                  contactPerson={businessUser.contactPerson}
                  organizationNo={businessUser.organizationNo}
                  website={businessUser.website}
                  adminList={adminList}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

export default Notification;
