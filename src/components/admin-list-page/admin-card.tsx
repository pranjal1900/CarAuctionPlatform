import React from "react";
import { Button } from "../ui/button";
import { User } from "lucide-react";

const AdminCard = ({
  name,
  role,
  email,
  phone,
  personNumber,
  profileImage,
  isBlocked,
  onEditClick,
  onRejectClick,
  onUnblockClick,
}) => {
  return (
    <div className="flex flex-col lg:flex-row justify-between border-[#FF9776] border rounded max-w-7xl mx-auto">
      <div className="bg-[#FF9776] py-2 lg:py-14 px-2 basis-[2%]" />
      <div className="px-6 py-4 basis-[45%] flex gap-x-6 items-center">
        <div className="border rounded-full p-2">
          {/* Fallback for profile image */}
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              width={147}
              height={145}
              className="lg:w-40 lg:h-36 rounded-full"
            />
          ) : (
            <User className="h-20 w-20 " color="#0A607C" />
          )}
        </div>
        <div className="space-y-6">
          <div>
            <h2 className="text-base lg:text-lg font-medium space-y-4">
              <span className="text-[#0B5F7C]">Navn:</span>
              <span className="text-black"> {name}</span>
            </h2>
            <p className="text-xs lg:text-sm text-[#0B5F7C]">Rolle: {role}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs lg:text-sm text-[#0B5F7C]">E-post: {email}</p>
            <p className="text-xs lg:text-sm text-[#0B5F7C]">
              Mobilnummer: {phone}
            </p>
            <p className="text-xs lg:text-sm text-[#0B5F7C]">
              Person nr: {personNumber}
            </p>
          </div>
        </div>
      </div>
      <div className="p-2 lg:px-6 py-4 xl:basis-[32%] flex flex-col justify-end">
        {/* Edit button, hidden initially */}
        <Button
          className="bg-[#D6F5EC] 2xl:px-24 xl:py-4 rounded-full h-auto w-auto text-[#008B65] text-sm xl:text-base py-2"
          style={{
            display: "none", // If needed to make this conditional, change this accordingly
          }}
          onClick={onEditClick}
        >
          Endre info/passord/rådgiver
        </Button>
      </div>
      <div className="text-right xl:basis-[25%] p-2 pb-4 flex flex-col justify-between">
        <p className="text-xs lg:text-sm text-[#0B5F7C] hidden lg:block">
          Min profil
        </p>
        {isBlocked ? (
          <Button
            className="bg-[#FBD2D6] 2xl:px-24 xl:py-4 rounded-full h-auto w-auto text-[#EE5462] text-sm xl:text-base py-2"
            onClick={onUnblockClick}
          >
            UNBLOCK ADMIN
          </Button>
        ) : (
          // Only show "BLOCK ADMIN" button if the role is not "SUPER_ADMIN"
          role !== "SUPER_ADMIN" && (
            <Button
              className="bg-[#FBD2D6] 2xl:px-24 xl:py-4 rounded-full h-auto w-auto text-[#EE5462] text-sm xl:text-base py-2"
              onClick={onRejectClick}
            >
              BLOCK ADMIN
            </Button>
          )
        )}
      </div>
    </div>
  );
};

export default AdminCard;
