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
// import DateOfBirth from "../form-elements/form-date-of-birth";


const BusinessProfile = ({
    dateOfBirth,
    email,
    phoneNumber,
    address,
    city,
    postalNo,
    onClick,
    createdAt,
    organizationNo,
    companyName,
    contactPerson,
    website,
    adminList
    
}:{
    dateOfBirth: string,
    email: string,
    phoneNumber: string,
    address: string,
    city: string,
    postalNo: string,
    onClick: any;
    createdAt: string;
    organizationNo: string;
    companyName: string;
    contactPerson: string;
    website: string;
    adminList: any[]
}) => {
  const [selectedAdminEmail, setSelectedAdminEmail] = useState<string | null>(null);


  return (
    <div className="flex flex-col md:flex-row border-[#FF9776] border rounded max-w-7xl mx-auto">
      <div className="bg-[#FF9776] py-4 md:py-14 px-2 basis-full md:basis-[4%]">
        <p className="text-center md:[writing-mode:vertical-lr] text-lg font-medium text-white">
            BEDRIFT
        </p>
      </div>
      <div className="px-3 xl:px-6 py-4 space-y-8 basis-full md:basis-[27%] flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-medium space-y-4">
            <span className="text-[#0B5F7C]">Kontakt person: </span>
            <span className="text-black"> {contactPerson}</span> {/* Replace with actual user data */}
          </h2>
          <p className="text-sm text-[#0B5F7C]">Fødselsdato: {dateOfBirth}</p> {/* Replace with actual user data */}
          <p className="text-sm text-[#0B5F7C]">E-post: {email}</p> {/* Replace with actual user data */}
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
          <p className="text-sm text-[#0B5F7C]">Mobilnummer: {phoneNumber}</p> {/* Replace with actual user data */}
          <p className="text-sm text-[#0B5F7C]">Gateadresse:  {address}</p> {/* Replace with actual user data */}
          <p className="text-sm text-[#0B5F7C]">Postnummer: {postalNo}</p> {/* Replace with actual user data */}
          <p className="text-sm text-[#0B5F7C]">By: {city}</p> {/* Replace with actual user data */}
        </div>
        <Button className="bg-[#FBD2D6] xl:px-24 py-3 rounded-full h-auto w-auto text-[#EE5462]">
            Avslå
        </Button>
        
      </div>
      <div className="px-3 xl:px-6 py-4 space-y-8 basis-full md:basis-[27%] flex flex-col justify-between">
        <div className="space-y-1">
            <p className="text-sm text-[#0B5F7C]">Organisasjonsnummer: {organizationNo}</p> {/* Replace with actual user data */}
            <p className="text-sm text-[#0B5F7C]">CompanyName:  {companyName}</p> {/* Replace with actual user data */}
            <p className="text-sm text-[#0B5F7C]">Contact Person: {contactPerson}</p> {/* Replace with actual user data */}
            <p className="text-sm text-[#0B5F7C]">website: {website}</p> {/* Replace with actual user data */}
            </div>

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
        <p className="text-sm text-[#0B5F7C]">{createdAt}</p> {/* Replace with actual date */}
      </div>
    </div>
  );
};

export default BusinessProfile;
