"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "@/schema/userSchema"; // Import the user schema
import axios from "axios";
import { z } from "zod";
import FormInput from "@/components/form-elements/form-input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form } from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { getUser, updateUser } from "@/services/dbActions/settings";
import ClipLoader from "react-spinners/ClipLoader";

const InnStillinger = () => {
  // Define form using the zod resolver and schema
  const form = useForm<any>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      contactPerson: "",
      email: "",
      contactNo: "",
      postalNo: "",
      address: "",
      city: "",
      dateOfBirth: "",
      organizationNo: "",
      companyName: "",
      website: "",
      businessEmail: "",
    },
  });

  const [loading, setLoading] = useState(false);  

  const { setValue } = form;

  const [termsObject, setTermsObject] = useState({
    term1: false,
    term2: false,
    term3: false,
  });

  const [userType, setUserType] = useState("private-user");

  // Fetch user information on component render
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const user = JSON.parse(localStorage.getItem("user") || "");
        if (!user) {
          console.error("User not found in local storage");
          return;
        }
        const response = await getUser(user.id); // Example API route
        const userData = response;
        setLoading(false);

        if ("error" in userData) {
          console.error("Error in user data:", userData.error);
          return;
        }

        // Set user type
        setUserType(userData.type || "private-user");

        // Populate the form with the fetched user data
        setValue("contactPerson", userData.name || userData.companyName);
        setValue("email", userData.email);
        setValue("emailForNotifications", userData.emailForNotifications);
        setValue("contactNo", userData.contactNo);
        setValue("postalNo", userData.postalNo);
        setValue("address", userData.address);
        setValue("city", userData.city);
        setValue(
          "dateOfBirth",
          userData.dateOfBirth.toISOString().split("T")[0]
        );

        // Set business user data if the user is a business
        if (userData.type === "business-user") {
          setValue("organizationNo", userData.organizationNo);
          setValue("companyName", userData.companyName);
          setValue("website", userData.website);
          setValue("businessEmail", userData.email);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [setValue]);

  const onSubmit = async (values: z.infer<typeof userSchema>) => {
    try {
      if (!termsObject.term1 || !termsObject.term2 || !termsObject.term3) {
        alert("Please accept all terms and conditions");
        return;
      }

      const user = JSON.parse(localStorage.getItem("user") || "");
      if (!user) {
        console.error("User not found in local storage");
        return;
      }

      const response = await updateUser(user.id, values); // Example API route
      if ("error" in response) {
        console.error("Error updating user data:", response.error);
        return;
      }

      alert("User data updated successfully");
      const userData = response;

      // Update form values with updated user data
      setValue("contactPerson", userData.name);
      setValue("email", userData.email);
      setValue("emailForNotifications", userData.emailForNotifications);
      setValue("contactNo", userData.contactNo);
      setValue("postalNo", userData.postalNo);
      setValue("address", userData.address);
      setValue("city", userData.city);
      setValue("dateOfBirth", userData.dateOfBirth.toISOString().split("T")[0]);

      if (userData.type === "business-user") {
        setValue("organizationNo", userData.organizationNo);
        setValue("companyName", userData.companyName);
        setValue("website", userData.website);
        setValue("businessEmail", userData.email);
      }
    } catch (error) {
      console.error("Error updating user data:", error);
    }
  };

  if (loading) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  return (
    <ScrollArea className="h-full bg-white">
      <div className="flex-1 p-4 md:p-8 pt-6 ">
        <div className="mb-8 lg:mb-20 space-y-8">
          <h2 className="text-xl lg:text-2xl font-bold tracking-tight">
            Innstillinger -{" "}
            <span className="text-primaryred">
              {userType === "business-user" ? "bedrift" : "privat"}
            </span>
          </h2>
        </div>
        <Form {...form}>
          <form
            className="lg:pt-5 bg-white lg:pl-10 lg:pr-5"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <div className="space-y-6">
              <div className="flex flex-col lg:flex-row gap-y-6 lg:gap-y-0 gap-x-9">
                <div className="basis-[33%]">
                  <FormInput
                    name="contactPerson"
                    label={`${userType === "business-user" ? "Kontaktperson" : "Navn"}`}
                    className="border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto bg-[#EBEBEB]"
                    disabled
                  />
                </div>
                <div className="basis-[33%]">
                  <FormInput
                    name="email"
                    label="E-post"
                    className="border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto bg-[#EBEBEB]"
                    disabled
                  />
                </div>
                <div className="basis-[33%]">
                  <FormInput
                    name="contactNo"
                    label="Telefon nr"
                    className="border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto"
                  />
                </div>
              </div>
              {/* Address & Postnr */}
              <div className="flex flex-col lg:flex-row gap-y-6 lg:gap-y-0 gap-x-9">
                <div className="basis-[20%]">
                  <FormInput
                    name="postalNo"
                    label="Postnr"
                    className={`border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto ${userType === "business-user" ? "bg-[#EBEBEB]" : ""}`}
                    disabled={userType === "business-user"}
                  />
                </div>
                <div className="basis-[40%]">
                  <FormInput
                    name="address"
                    label="Address"
                    className={`border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto ${userType === "business-user" ? "bg-[#EBEBEB]" : ""}`}
                    disabled={userType === "business-user"}
                  />
                </div>
              </div>
              {userType === "business-user" && (
                <>
                  <div className="flex flex-col lg:flex-row gap-y-6 lg:gap-y-0 gap-x-9">
                    <div className="basis-[33%]">
                      <FormInput
                        name="organizationNo"
                        label="Organisasjonsnr"
                        className="border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto bg-[#EBEBEB]"
                        disabled
                      />
                    </div>
                    <div className="basis-[33%]">
                      <FormInput
                        name="companyName"
                        label="Bedriftsnavn"
                        className="border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto bg-[#EBEBEB]"
                        disabled
                      />
                    </div>
                  </div>
                  <div className="flex flex-col lg:flex-row gap-y-6 lg:gap-y-0 gap-x-9">
                    <div className="basis-[33%]">
                      <FormInput
                        name="businessEmail"
                        label="E-post til bedrift"
                        className="border-2 border-gray-100 py-2 lg:py-4 h-auto"
                      />
                    </div>
                    <div className="basis-[33%]">
                      <FormInput
                        name="website"
                        label="Website"
                        className="border-2 border-gray-100 py-2 lg:py-4 h-auto"
                      />
                    </div>
                  </div>
                </>
              )}
              {/* By and Date of Birth */}
              <div className="flex flex-col lg:flex-row gap-y-6 lg:gap-y-0 gap-x-9">
                <div className="basis-[30%]">
                  <FormInput
                    name="emailForNotifications"
                    label="E-post for varsler"
                    className="border-2 border-gray-100 py-2 lg:py-4 h-auto"
                  />
                </div>
                <div className="basis-[30%]">
                  <FormInput
                    name="dateOfBirth"
                    type="date"
                    label="Fødselsdato"
                    className="border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto bg-[#EBEBEB]"
                    disabled
                  />
                </div>
              </div>
            </div>
            <div className="py-6 text-[#717171]">
              <label
                htmlFor="checkbox-1"
                className="flex items-center space-x-2"
              >
                <Checkbox
                  checked={termsObject.term1}
                  onCheckedChange={(e) =>
                    setTermsObject({ ...termsObject, term1: e as boolean })
                  }
                  id="checkbox-1"
                />
                <span>Motta e-post ved nye auksjoner</span>
              </label>
              <label
                htmlFor="checkbox-2"
                className="flex items-center space-x-2"
              >
                <Checkbox
                  checked={termsObject.term2}
                  onCheckedChange={(e) =>
                    setTermsObject({ ...termsObject, term2: e as boolean })
                  }
                  id="checkbox-2"
                />
                <span>Send meg e-post bud mottatt på mine auksjoner</span>
              </label>
              <label
                htmlFor="checkbox-3"
                className="flex items-center space-x-2"
              >
                <Checkbox
                  checked={termsObject.term3}
                  onCheckedChange={(e) =>
                    setTermsObject({ ...termsObject, term3: e as boolean })
                  }
                  id="checkbox-3"
                />
                <span>
                Send meg e-post når det blir gitt høyre bud på auksjoner jeg har gitt bud
                </span>
              </label>
            </div>
            <div className="mt-4">
              <Button type="submit" variant="default">
                Lagre endringer
              </Button>
            </div>
            
          </form>
        </Form>
      </div>
    </ScrollArea>
  );
};

export default InnStillinger;
