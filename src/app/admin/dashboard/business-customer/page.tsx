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
import CustomerDetails from "@/components/business-customer-details/bcustomer";
import api from "@/helpers/axios/axiosInstance";
import { useRouter } from "next/navigation";
import ClipLoader from "react-spinners/ClipLoader";
import {
  blockUser,
  deleteUser,
  unBlockUser,
} from "@/services/dbActions/adminCalls";

const BusinessCustomer = () => {
  const [businessUsers, setBusinessUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>(""); // Search state
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(true);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    Id: "",
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        if (typeof window === undefined) return;
        const user = JSON.parse(localStorage.getItem("adminUser") || "");
        setUserData(user);
        const res = await api.get("/api/admin/business-user");
        setBusinessUsers(res.data.businessUsers);
        setFilteredUsers(res.data.businessUsers); // Initially show all users
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.log("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
  
    // Filter the business users based on name, organization number, or contact person
    const filtered = businessUsers.filter((user) => {
      return (
        (user.companyName && user.companyName.toLowerCase().includes(value)) ||
        (user.organizationNo && user.organizationNo.toLowerCase().includes(value)) ||
        (user.contactPerson && user.contactPerson.toLowerCase().includes(value))
      );
    });
  
    setFilteredUsers(filtered);
  };
  

  const onClickBlock = async (email: string, isVerified: boolean) => {
    console.log("User email:", email);
    try {
      if (isVerified) {
        await blockUser(email);
        alert("User Blocked successfully");
        window.location.reload();
      } else {
        await unBlockUser(email);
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

  const onClickEdit = (id: string) => {
    router.push(`/admin/dashboard/${id}/edit-info/business`);
  };

  const onClickDelete = async (email: string) => {
    console.log("User email:", email);
    try {
      await deleteUser(email);
      alert("User deleted successfully");
      window.location.reload();
    } catch (error) {
      console.log("Error deleting user:", error);
    }
  };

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
                      {userData.name}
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
              onChange={handleSearch} // Call the search function on input change
            />
          </div>
          <Separator className="my-4 bg-[#EEEEEE]" />

          {/* Content Section */}
          <div className="space-y-10 mt-10">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((businessUser) => (
                <div key={businessUser.id}>
                  <CustomerDetails
                    key={businessUser.id}
                    name={businessUser.companyName}
                    dateOfBirth={businessUser.dateOfBirth}
                    email={businessUser.email}
                    contactNo={businessUser.contactNo}
                    adminName={businessUser.adminName}
                    address={businessUser.address}
                    city={businessUser.city}
                    postalNo={businessUser.postalNo}
                    createdAt={businessUser.createdAt}
                    contactPerson={businessUser.contactPerson}
                    organizationNo={businessUser.organizationNo}
                    isVerified={businessUser.isVerified}
                    id={businessUser.id}
                    onClickBlock={() =>
                      onClickBlock(businessUser.email, businessUser.isVerified)
                    }
                    onClickHistory={() => onClickHistory(businessUser.email)}
                    onClickEdit={() => onClickEdit(businessUser.id)}
                    onClickDelete={() => onClickDelete(businessUser.email)}
                  />
                </div>
              ))
            ) : (
              <p>No users found</p>
            )}
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

export default BusinessCustomer;
