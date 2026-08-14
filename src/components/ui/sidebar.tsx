"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { navItems } from "@/data/constants";
import { DashboardNav } from "./dashboard-nav";
import Image from "next/image";
import { DashboardCard } from "./dashboard-card";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/helpers/axios/axiosInstance";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export default function Sidebar({ className }: SidebarProps) {
  const [role, setRole] = useState<string | null>(null);
  const router = useRouter();
  const [admin, setAdminDetails] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const getAdminDetails = async () => { 
    try {
      const res = await api.get("/api/user/me");
      const data = res.data;
      setAdminDetails(data.userDetails.assignedAdmin || null); // Safe assignment
    } catch (error) {
      console.error("Failed to fetch admin details", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAdminDetails();
    const storedRole = localStorage.getItem("role");
    setRole(storedRole);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    router.push("/login");
  };

  return (
    <div className={cn("py-16 text-white", className)}>
      <div className="space-y-4 py-4">
        <div className="py-2">
          <div className="px-3">
            <Link href="/">
              <Image
                src={"/nettauto-dashboard-logo.png"}
                alt="Logo"
                width={280}
                height={35}
              />
            </Link>
          </div>

          <div className="space-y-1 mt-12">
            {role && <DashboardNav items={navItems(role)} />}
          </div>
          
          <div className="mt-4 ml-4">
            <button
              onClick={handleLogout}
              className="bg-red-700 p-3 rounded-sm w-32 hover:bg-red-900"
            >
              Logout
            </button>
          </div>

          {/* Admin Details Section */}
          <div className="flex justify-center mt-6">
            {loading ? (
              <p>Loading admin details...</p>
            ) : admin ? (
              <DashboardCard
                name={admin.firstName || "Admin not assigned"}
                email={admin.email || "No email available"}
                lastName={admin.lastName || ""}
                contactNo={admin.contactNo || "No contact available"}
              />
            ) : (
              <p className="text-red-500">No admin assigned</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
