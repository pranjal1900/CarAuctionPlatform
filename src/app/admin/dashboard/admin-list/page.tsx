"use client";
import React, { useState, useEffect } from "react";
import AdminCard from "@/components/admin-list-page/admin-card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import api from "@/helpers/axios/axiosInstance";
import { getAdminList } from "@/services/dbActions/adminCalls";
import { PlusCircle } from "lucide-react";
import ClipLoader from "react-spinners/ClipLoader";
import { set } from "date-fns";


// Modal Component
const Modal = ({ isOpen, onClose, onAddEmail }: { isOpen: boolean; onClose: () => void; onAddEmail: (email: string) => void }) => {
  const [email, setEmail] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-lg w-[300px] space-y-4">
        <h3 className="text-xl font-semibold text-gray-700">Add New User</h3>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none"
          placeholder="Enter email"
        />
        <div className="flex space-x-2">
          <Button className="flex-1 bg-blue-500 text-white" onClick={() => onAddEmail(email)}>
            Add Email
          </Button>
          
        </div>
        <Button className="w-full mt-2 text-sm text-gray-500" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </div>
  );
};

const AdminList = () => {
  const [admins, setAdmins] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isModalOpen, setModalOpen] = useState(false); // Modal state
  const [newEmail, setNewEmail] = useState("");
  const [reload, setReload] = useState(0);

  const removeAdmin = async (email: string) => {
    try {
      const response = await api.post("/api/admin/block-admin", { email });
      if (!response.data.success) {
        alert("Failed to remove admin or You are not authorized to perform this action");
      } else {
        alert("Admin removed successfully");
        setReload(reload + 1);
      }
    } catch (error) {
      console.log("Error removing admin:", error);
    }
  };

  const unblockAdmin = async (email: string) => {
    try {
      const response = await api.post("/api/admin/unblock-admin", { email });
      if (!response.data.success) {
        alert("Failed to unblock admin or You are not authorized to perform this action");
        
      } else {
        alert("Admin unblocked successfully");
        setReload(reload + 1);
      }
    } catch (error) {
      console.log("Error unblocking admin:", error);
    }
  };

  const fetchAdmins = async () => {
    try {
      const res = await getAdminList();
      const data = res;
      if (data) {
        setAdmins(data || []);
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
  }, [reload]);

  const handleOpenModal = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);

  const handleAddEmail = async (email: string) => {
    try {
      setNewEmail(email);
      const res = await api.post("/api/admin/add-admin", { email });  
  
      if (res.data.success) {
        alert("Admin added successfully");
      } else {
        alert("Failed to add admin or You are not authorized to perform this action");
      }
    } catch (error) {
      alert("Failed to add admin or You are not authorized to perform this action");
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
    <ScrollArea className="h-full pl-6 m-10">
      <div className="mb-6 space-y-8">
        <h2 className="text-2xl font-bold tracking-tight">Admin list</h2>
        <Button
          className="rounded-full px-8 bg-white space-x-4 font-medium py-2 h-auto group"
          onClick={handleOpenModal}
        >
          <span className="text-[#0B5F7C] text-base group-hover:text-white">
            New user
          </span>
          <PlusCircle className="mr-2 h-7 w-7 text-[#0B5F7C] group-hover:text-white" />
        </Button>
      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} onAddEmail={handleAddEmail} />

      <div className="flex-1 space-y-10 p-4 md:p-8 pt-6 bg-white rounded-2xl">
        <div className="space-y-10 mt-10">
          {admins.map((admin, index) => (
            <AdminCard
              key={index}
              name={admin.firstName + " " + admin.lastName}
              role={admin.role}
              email={admin.email}
              phone={admin.contactNo}
              personNumber={admin.socialSecurityNo}
              isBlocked={admin.isBlocked}
              profileImage={""}
              onEditClick={() => alert("Edit Info")}
              onRejectClick={async () => await removeAdmin(admin.email)}
              onUnblockClick={() => unblockAdmin(admin.email)}
            />
          ))}
        </div>
      </div>
    </ScrollArea>
  );
};

export default AdminList;
