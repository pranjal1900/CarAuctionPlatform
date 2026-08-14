"use client";
import BusinessRegistrationForm from "@/components/business-customer-registration/business-regis-edit-form";
import { useParams } from "next/navigation";

const BusinessRegistration = () => {
  const params = useParams(); // Use next/navigation's useParams
  const id = params?.id; // Access the 'id' param from the route

  return (
    <div className="">
      <BusinessRegistrationForm Id={Array.isArray(id) ? id[0] : id} />
    </div>
  );
};

export default BusinessRegistration;
