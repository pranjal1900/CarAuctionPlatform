"use client";
import api from "@/helpers/axios/axiosInstance";
import { useEffect, useState } from "react";
import AuctionsFolder from "../../../../components/auctionfolder/auctionFolders";
import PasswordPopup from "@/components/auctionfolder/passwordPopup";
import { useRouter } from "next/navigation";
import ClipLoader from "react-spinners/ClipLoader";

export default function AuctionsPage() {
  const [folders, setFolders] = useState([]);
  const [showPasswordPopup, setShowPasswordPopup] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<string | null>(null);  

  const router = useRouter();

  const fetchFolders = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/buyer/auctionfolders");
      const folders = res.data;
      setLoading(false);
      setFolders(folders.folders);
    } catch (error) {
      console.error("Failed to fetch folders:", error);
      setLoading(false);
    }
  };

  const handleVerifyPassword = async (password) => {
    try {
      setLoading(true);
      const res = await api.post("/api/buyer/verifyfolderpassword", {
        id: selectedFolder.id,
        password,
      });
      setLoading(false);
      if (res.data.success) {
        console.log("Password verified");

        // Only access localStorage in the client-side
        if (typeof window !== 'undefined') {
          localStorage.setItem("folderPassword", selectedFolder.password);
          localStorage.setItem("folderName", selectedFolder.folderName);
          localStorage.setItem("folderId", selectedFolder.id);
        }

        setShowPasswordPopup(false);
        router.push("/dashboard/auctions");
      } else {
        alert("Feil passord");
        console.error("Failed to verify password");
      }
    } catch (error) {
      setLoading(false);
      alert("Feil passord");
      console.error("Failed to verify password:", error);
    }
  };

  useEffect(() => {
    // Check if the code is running on the client
    if (typeof window !== 'undefined') {
      const user = JSON.parse(localStorage.getItem("user") || '{}');
      setRole(user.role);
      fetchFolders();
    }
  }, []);

  if (loading) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-100 flex flex-col py-12">
      <h2 className="text-base lg:text-lg xl:text-3xl font-bold tracking-tight font-neulis ml-12">
        <span className="text-primaryred">Auksjoner</span>
      </h2>

      {folders && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
          {folders.map((folder) => (
            <div
              key={folder.id}
              className="bg-white shadow-xl rounded-3xl p-4 flex flex-col justify-center items-center "
              onClick={() => {
                setSelectedFolder(folder);

                if (folder.businessCustomerOnly && role === "private-user") {
                  alert("Denne auksjonen er kun for bedriftskunder");
                  return;
                }

                if (folder.passwordRequired) {
                  setShowPasswordPopup(true);
                } else {
                  // Only access localStorage in the client-side
                  if (typeof window !== 'undefined') {
                    localStorage.setItem("folderPassword", folder.password);
                    localStorage.setItem("folderName", folder.folderName);
                    localStorage.setItem("folderId", folder.id);
                  }
                  router.push("/dashboard/auctions");
                }
              }}
            >
              <AuctionsFolder folder={folder} />
            </div>
          ))}
        </div>
      )}

      {showPasswordPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-10 p-5 ">
          <div className="w-1/5">
            <PasswordPopup
              password=""
              onSubmit={(password) => {
                handleVerifyPassword(password);
              }}
              setPopUp={setShowPasswordPopup}
            />
          </div>
        </div>
      )}
    </div>
  );
}
