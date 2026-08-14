import React, { useState } from "react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const UserProfile = ({
  name,
  dateOfBirth,
  email,
  phoneNumber,
  address,
  city,
  postalNo,
  onClick,
  createdAt,
  adminList,
}: {
  name: string;
  dateOfBirth: string;
  email: string;
  phoneNumber: string;
  address: string;
  city: string;
  postalNo: string;
  onClick: any;
  createdAt: string;
  adminList: any[];
}) => {
  // State to store the selected admin's email ID
  const [selectedAdminEmail, setSelectedAdminEmail] = useState<string | null>(null);

  return (
    <div className="flex flex-col md:flex-row border-[#FF9776] border rounded max-w-7xl mx-auto">
      <div className="bg-[#6BA5B8] py-4 md:py-14 px-2 basis-full md:basis-[4%]">
        <p className="text-center md:[writing-mode:vertical-lr] text-lg font-medium text-white">
          PRIVAT
        </p>
      </div>
      <div className="px-3 xl:px-6 py-4 space-y-8 basis-full md:basis-[27%] flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-medium space-y-4">
            <span className="text-[#0B5F7C]">Navn:</span>
            <span className="text-black"> {name}</span>
          </h2>
          <p className="text-sm text-[#0B5F7C]">Fødselsdato: {dateOfBirth}</p>
          <p className="text-sm text-[#0B5F7C]">E-post: {email}</p>
        </div>
        <Button
          className="bg-[#D6F5EC] xl:px-24 py-3 rounded-full h-auto w-auto text-[#008B65]"
          onClick={() => {
            console.log("clicked");
            onClick(selectedAdminEmail);
          }}
          // Disable button if no admin is selected
          disabled={!selectedAdminEmail}
        >
          Godta
        </Button>
      </div>
      <div className="px-3 xl:px-6 py-4 space-y-8 basis-full md:basis-[27%] flex flex-col justify-between">
        <div className="space-y-1">
          <p className="text-sm text-[#0B5F7C]">Mobilnummer: {phoneNumber}</p>
          <p className="text-sm text-[#0B5F7C]">Gateadresse: {address}</p>
          <p className="text-sm text-[#0B5F7C]">Postnummer: {postalNo}</p>
          <p className="text-sm text-[#0B5F7C]">By: {city}</p>
        </div>
        <Button className="bg-[#FBD2D6] xl:px-24 py-3 rounded-full h-auto w-auto text-[#EE5462]">
          Avsla
        </Button>
      </div>
      <div className="px-3 xl:px-6 py-4 space-y-8 basis-full md:basis-[27%] flex flex-col justify-end">
        <Select
          onValueChange={(value) => {
            setSelectedAdminEmail(value); // Update the selected email
            console.log("Selected Admin Email: ", value);
          }}
        >
          <SelectTrigger className="xl:w-[320px] border-[#EEEEEE] rounded-full py-3 h-auto pl-8">
            <SelectValue placeholder="Assign Admin" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Assign Admin</SelectLabel>

              {adminList.length > 0 &&
                adminList.map((admin, index) => (
                  <SelectItem key={index} value={admin.email}>
                    {admin.firstName + " " + admin.lastName}
                  </SelectItem>
                ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="text-right basis-full md:basis-[15%] p-2">
        <p className="text-sm text-[#0B5F7C]">{createdAt}</p>
      </div>
    </div>
  );
};

export default UserProfile;
