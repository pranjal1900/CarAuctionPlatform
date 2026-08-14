"use client"
import { cn } from "@/lib/utils";
import { adminDashboardItems, navItems } from "@/data/constants";
import { DashboardNav } from "./dashboard-nav";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";


interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
}

export default function Sidebar({ className }: SidebarProps) {
  // const session = (await getServerSession(authOptions)) as any;
  // const role = session?.role;
  const role = "admin";
  const router = useRouter();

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
            <DashboardNav items={adminDashboardItems} />
          </div>
          <div className="ml-5 mt-4">
            <button onClick={()=>{
              router.push("/admin/auth/login");
            }} className="bg-red-500 p-2.5 rounded-sm w-1/2 hover:bg-red-700">Logout</button>
          </div>
        </div>
      </div>
    </div>
  );
}
