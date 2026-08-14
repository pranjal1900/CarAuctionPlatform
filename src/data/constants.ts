import { NavItem } from "@/types";

// Header Navigation Links
export const headerNavLinks = [
    { href: "/", title: "Home" },
    { href: "/infosenter", title: "Info Center" },
    { href: "/dealers", title: "How It Works" },
];

// General Navigation Items (based on role)
export const navItems = (role: string): NavItem[] => [
    {
        title: "Dashboard",
        href: "/dashboard",
        label: "Dashboard",
    },
    {
        title: "Customers for Approval",
        href: "/dashboard/notification",
        label: "Notification",
    },
    {
        title: "Business Customers",
        href: "/dashboard/business-customer",
        label: "Business Customer",
    },
    {
        title: "Listings",
        href: "/dashboard/advertisements",
        label: "Advertisements",
    },
    {
        title: "Ended Auctions",
        href: "/dashboard/end-of-auctions",
        label: "End Of Auctions",
    },
    {
        title: "Admin List",
        href: "/dashboard/admin-list",
        label: "Admin List",
    },
    {
        title: "Add Listing Options",
        href: "/dashboard/add-choices-to-ads",
        label: "Add Choices To Ads",
    },
    // Buyer
    {
        title: "Active Auctions",
        href: "/dashboard/active-auctions",
        label: "Auctions"
    },
    {
        title: "My Bids",
        href: "/dashboard/my-bids",
        label: "My Bids"
    },
    {
        title: "My Purchases",
        href: "/dashboard/my-purchases",
        label: "My Purchases"
    },

    // Seller-specific routes
    {
        title: "My Auctions",
        href: "/dashboard/my-auctions",
        label: "My Auctions",
    },
    {
        title: "Sold Cars",
        href: "/dashboard/sold-cars",
        label: "Sold Cars",
    },
    {
        title: "Alerts",
        href: "/dashboard/alerts",
        label: "Alerts",
    },
    {
        title: "Settings",
        href: "/dashboard/innstillinger",
        label: "Settings",
    },
    {
        title: "Logout",
        label: "Logout",
    }

].filter(item => {
    if (role === "seller") {
        const renderPages = ["My Auctions", "Sold Cars", "Alerts", "Settings", "Logout"];
        return renderPages.includes(item.title);
    } else if (role === "buyer") {
        const renderPages = ["Active Auctions", "My Bids", "My Purchases", "Alerts", "Settings", "Logout"];
        return renderPages.includes(item.title);
    } else if (role === "admin") {
        const renderPages = ["Dashboard", "Customers for Approval", "Business Customers", "Listings", "Ended Auctions", "Admin List", "Add Listing Options", "Logout"];
        return renderPages.includes(item.title);
    }
    return true; // Show all items for other roles
});

// Admin Dashboard Constants
export const adminDashboardItems: NavItem[] = [
    {
        title: "Dashboard",
        href: "/admin/dashboard",
        label: "Admin Dashboard",
    },
    {
        title: "Customers for Approval",
        href: "/admin/dashboard/customer-for-approvals",
        label: "customer-for-approvals",
    },
    {
        title: "Business Customers",
        href: "/admin/dashboard/business-customer",
        label: "Business Customer",
    },
    {
        title: "Private Customers",
        href: "/admin/dashboard/private-customer",
        label: "Private Customer",
    },
    {
        title: "Listings",
        href: "/admin/dashboard/advertisements",
        label: "Advertisements",
    },
    {
        title: "Ended Auctions",
        href: "/admin/dashboard/end-of-auctions",
        label: "End Of Auctions",
    },
    {
        title: "Admin List",
        href: "/admin/dashboard/admin-list",
        label: "Admin List",
    },
    {
        title: "Add Listing Options",
        href: "/admin/dashboard/add-choices-to-ads",
        label: "Add Choices To Ads",
    },
    {
        title: "Create Closed Auction",
        href: "/admin/dashboard/auction-folder",
        label: "Create folders for auction"
    }
];

// Authentication Keys
export const AUTH_KEY = "accessToken";
export const ACCESS_TOKEN_KEY = "nettauto-access-token";
