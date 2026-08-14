"use client";

import { FaChevronDown } from "react-icons/fa6";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { useEffect, useState } from "react";
import axios from "axios";
import api from "@/helpers/axios/axiosInstance";
import PrivateCustomerDetails from "@/components/private-customer-details/privateCustomerDetails";
import ClipLoader from "react-spinners/ClipLoader";
import { useRouter } from "next/navigation";
import {
  blockUser,
  deleteUser,
  unBlockUser,
} from "@/services/dbActions/adminCalls";

const PrivateCustomer = () => {
  const [privateUsers, setPrivateUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>(""); // Search term state
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    Id: "",
  });
  const router = useRouter();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        if (typeof window === undefined) return;
        const user = JSON.parse(localStorage.getItem("adminUser") || "");
        setUserData(user);
        const res = await api.get("/api/admin/private-user");
        setPrivateUsers(res.data.businessUsers);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.log("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);

  const onClickBlock = async (email: string, isVerified: boolean) => {
    console.log("User email:", email);
    try {
      if (isVerified) {
        const response = await blockUser(email);
        alert("User Blocked successfully");
        window.location.reload();
      } else {
        const response = await unBlockUser(email);
        alert("User Unblocked successfully");
        window.location.reload();
      }
    } catch (error) {
      console.log("Error blocking user:", error);
    }
  };

  const onClickHistory = async (email: string) => {
    router.push(`/admin/dashboard/history/${email}`);
  };

  const onClickEdit = async (id: string) => {
    router.push(`/admin/dashboard/${id}/edit-info/private`);
  };

  const onClickDelete = async (email: string) => {
    console.log("User email:", email);
    try {
      const response = await deleteUser(email);
      alert("User deleted successfully");
      window.location.reload();
    } catch (error) {
      console.log("Error deleting user:", error);
    }
  };

  // Filter the users based on the search term
  const filteredUsers = privateUsers.filter((user) => {
    const searchLower = searchTerm.toLowerCase();
  
    return (
      (user.name && user.name.toLowerCase().includes(searchLower)) ||
      (user.email && user.email.toLowerCase().includes(searchLower)) ||
      (user.contactNo && user.contactNo.toLowerCase().includes(searchLower)) ||
      (user.organizationNo && user.organizationNo.toLowerCase().includes(searchLower))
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
        {/* Header Section */}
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

        {/* Search Input Section */}
        <div>
          <div className="md:max-w-lg mx-auto">
            <InputButton
              endIcon={Search}
              placeholder="Organisasjonsnr / Bedriftsnavn / Navn / Telefon nr"
              className="border-black border rounded-full py-4 px-6 text-black"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} // Update search term
            />
          </div>
          <Separator className="my-4 bg-[#EEEEEE]" />

          {/* Content Section */}
          <div className="space-y-10 mt-10">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((privateUser) => (
                <div key={privateUser.id}>
                  <PrivateCustomerDetails
                    name={privateUser.name}
                    dateOfBirth={privateUser.dateOfBirth}
                    email={privateUser.email}
                    contactNo={privateUser.contactNo}
                    adminName={privateUser.adminName}
                    address={privateUser.address}
                    city={privateUser.city}
                    postalNo={privateUser.postalNo}
                    createdAt={privateUser.createdAt}
                    contactPerson={privateUser.contactPerson}
                    organizationNo={privateUser.organizationNo}
                    isVerified={privateUser.isVerified}
                    id={privateUser.id}
                    onClickBlock={() => {
                      onClickBlock(privateUser.email, privateUser.isVerified);
                    }}
                    onClickHistory={() => {
                      onClickHistory(privateUser.email);
                    }}
                    onClickEdit={() => {
                      onClickEdit(privateUser.id);
                    }}
                    onClickDelete={() => {
                      onClickDelete(privateUser.email);
                    }}
                  />
                </div>
              ))
            ) : (
              <p>No users found</p> // Message for no results
            )}
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

export default PrivateCustomer;
