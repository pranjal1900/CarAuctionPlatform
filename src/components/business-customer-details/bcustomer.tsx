import React from "react";
import { Button } from "../ui/button";
import formatIsoDateToReadable from "@/services/dateConverter";

interface CustomerDetailsProps {
  name: string;
  dateOfBirth: string;
  email: string;
  contactNo: string;
  address: string;
  city: string;
  postalNo: string;
  createdAt: string;
  organizationNo: string;
  contactPerson: string;
  onClickBlock: () => void;
  onClickHistory: () => void;
  onClickEdit: () => void;
  onClickDelete: () => void;
  adminName: string;
  isVerified: boolean;
  id: string;
}

const CustomerDetails: React.FC<CustomerDetailsProps> = ({
  dateOfBirth,
  id,
  email,
  contactNo,
  name,
  address,
  city,
  postalNo,
  createdAt,
  organizationNo,
  contactPerson,
  adminName,
  isVerified,
  onClickBlock,
  onClickHistory,
  onClickEdit,
  onClickDelete,
}) => {
  return (
    <div className="flex flex-col md:flex-row border-[#FF9776] border rounded max-w-7xl mx-auto">
      <div className="bg-[#FF9776] py-4 md:py-14 px-2 basis-full md:basis-[4%]"></div>
      <div className="px-3 xl:px-6 py-4 space-y-8 basis-full md:basis-[27%] flex flex-col justify-between">
        <div className="space-y-1">
          <h2 className="text-lg font-medium space-y-4">
            <span className="text-[#0B5F7C]">Navn:</span>
            <span className="text-black font-bold"> {name}</span>
          </h2>
          <p className="text-sm text-[#0B5F7C]">
            Kontakt person: {contactPerson}
          </p>
          <p className="text-sm text-[#0B5F7C]">E-post: {email}</p>
          <p className="text-sm text-[#0B5F7C]">Id: {id}</p>
          <p className="text-sm text-[#0B5F7C]">Telefonnummer: {contactNo}</p>
          <p className="text-sm text-[#0B5F7C]">
            Fødselsdato: {formatIsoDateToReadable(dateOfBirth)}
          </p>
          <p className="text-sm text-[#0B5F7C]">Rådgiver: {adminName}</p>
        </div>
      </div>
      <div className="px-3 xl:px-6 py-4 space-y-8 basis-full md:basis-[27%] flex flex-col justify-between">
        <div className="space-y-1 mt-7">
          <p className="text-sm text-[#0B5F7C]">
            Organisasjonsnummer: {organizationNo}
          </p>
          <p className="text-sm text-[#0B5F7C]">Gateadresse: {address}</p>
          <p className="text-sm text-[#0B5F7C]">Postnummer: {postalNo}</p>
          <p className="text-sm text-[#0B5F7C]">By: {city}</p>
        </div>
      </div>

      <div className="px-3 xl:px-6 py-4 space-y-8 basis-full md:basis-[27%] flex flex-col justify-between">
        <div className="space-y-3">
          <Button
            className="bg-[#c1dde6] xl:px-24 py-3 rounded-full h-auto w-full text-[#6BA5B8]"
            onClick={() => {
              onClickBlock();
            }}
          >
            {isVerified ? "Sperre kunde" : "Fjern blokkering"}
          </Button>
          <Button
            className="bg-[#6BA5B8] xl:px-24 py-3 rounded-full h-auto w-full text-[#ffffff]"
            
            onClick={() => {
              onClickHistory();
            }}
          >
            Historikk
          </Button>
          <Button
            className="bg-[#D6F5EC] xl:px-24 py-3 rounded-full h-auto w-full text-[#008B65]"
            onClick={() => {
              onClickEdit();
            }}
          >
            Endre info/passord/rådgiver
          </Button>
        </div>
      </div>

      <div className="px-3 xl:px-6 py-4 space-y-8 basis-full md:basis-[27%] flex flex-col justify-between">
        <div className="flex justify-end mr-4">
          {formatIsoDateToReadable(createdAt)}
        </div>
        <Button
          className="bg-[#FBD2D6] xl:px-24 py-3 rounded-full h-auto w-full text-[#EE5462]"
          onClick={() => {
            onClickDelete();
          }}
        >
          Avsla
        </Button>
      </div>
    </div>
  );
};

export default CustomerDetails;
