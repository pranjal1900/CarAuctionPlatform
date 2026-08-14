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
import { useRouter } from "next/navigation";
import ClipLoader from "react-spinners/ClipLoader";
const BusinessRegistrationEditForm = ({ Id }: { Id: string }) => {
  // Define form using the zod resolver and schema
  const form = useForm<z.infer<typeof userSchema>>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      contactPerson: "",
      email: "",
      contactNo: "",
      postalNo: "",
      address: "",
      city: "",
      dateOfBirth: "",
    },
  });

  const { setValue } = form;

  const [termsObject, setTermsObject] = useState({
    term1: false,
    term2: false,
    term3: false,
  });

  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(true);
  // Fetch user information on component render
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await getUser(Id); // Example API route
        const userData = response;

        if ("error" in userData) {
          console.error("Error in user data:", userData.error);
          return;
        }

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
        setLoading(false);
      } catch (error) {
        console.error("Error fetching user data:", error);
        setLoading(false);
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

      setValue("contactPerson", userData.name);
      setValue("email", userData.email);
      setValue("emailForNotifications", userData.emailForNotifications);
      setValue("contactNo", userData.contactNo);
      setValue("postalNo", userData.postalNo);
      setValue("address", userData.address);
      setValue("city", userData.city);
      setValue("dateOfBirth", userData.dateOfBirth.toISOString().split("T")[0]);
      router.push("/admin/dashboard/business-customer");
    } catch (error) {
      console.error("Error updating user data:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen ">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  return (
    <ScrollArea className="h-screen bg-white">
      <div className="flex-1 p-4 md:p-8 pt-6 ">
        <div className="mb-8 lg:mb-20 space-y-8">
          <h2 className="text-xl lg:text-2xl font-bold tracking-tight">
            Endre info - <span className="text-primaryred">Bedriftskunder</span>
          </h2>
        </div>
        <Form {...form}>
          <form
            className="lg:pt-5 bg-white lg:pl-10 lg:pr-5"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <div className="space-y-6">
              <div className="flex flex-col lg:flex-row gap-y-6 lg:gap-y-0 gap-x-9">
                <div className="basis-[33%] [&>*>label]:text-sm lg:[&>*>label]:text-base">
                  <FormInput
                    name="contactPerson"
                    label="Kontaktperson"
                    className="border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto"
                  />
                </div>
                <div className="basis-[33%] [&>*>label]:text-sm lg:[&>*>label]:text-base">
                  <FormInput
                    name="email"
                    label="E-post"
                    className="border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto"
                  />
                </div>
                <div className="basis-[33%] [&>*>label]:text-sm lg:[&>*>label]:text-base">
                  <FormInput
                    name="contactNo"
                    label="Telefon nr"
                    className="border-2 border-[#EBEBEB] py-2 lg:py-4 h-auto"
                  />
                </div>
              </div>
              {/* Addresse & Postnr*/}
              <div className="flex flex-col lg:flex-row gap-y-6 lg:gap-y-0 gap-x-9">
                {/* <div className="basis-[40%] [&>*>label]:text-sm lg:[&>*>label]:text-base">
                  <FormInput
                    name="passord"
                    label="Passord"
                    type="password"
                    className="bg-white rounded-lg border-2 border-gray-100 w-full py-2 lg:py-4 h-auto"
                  />
                </div> */}
                <div className="basis-[20%] [&>*>label]:text-sm lg:[&>*>label]:text-base">
                  <FormInput
                    name="postalNo"
                    label="Postnr"
                    className="bg-white rounded-lg border-2 border-gray-100 w-full py-2 lg:py-4 h-auto"
                  />
                </div>
                <div className="basis-[40%] [&>*>label]:text-sm lg:[&>*>label]:text-base">
                  <FormInput
                    name="address"
                    label="Address"
                    className="bg-white rounded-lg border-2 border-gray-100 w-full py-2 lg:py-4 h-auto"
                  />
                </div>
              </div>
              {/* by  */}
              <div className="flex flex-col lg:flex-row gap-y-6 lg:gap-y-0 gap-x-9">
                <div className="basis-[30%] [&>*>label]:text-sm lg:[&>*>label]:text-base">
                  <FormInput
                    name="emailForNotifications"
                    label="E-post for varsler"
                    className="bg-white rounded-lg border-2 border-gray-100 w-full py-2 lg:py-4 h-auto"
                  />
                </div>
                <div className="basis-[30%] [&>*>label]:text-sm lg:[&>*>label]:text-base">
                  <FormInput
                    name="dateOfBirth"
                    label="Fødselsdato"
                    className="bg-white rounded-lg border-2 border-gray-100 w-full py-2 lg:py-4 h-auto"
                  />
                </div>
                {/* <div className="basis-[70%] [&>*>label]:text-sm lg:[&>*>label]:text-base">
            <FormInput
              name="by"
              label="By"
              className="bg-white rounded-lg border-2 border-gray-100 w-full py-2 lg:py-4 h-auto"
            />
          </div> */}
              </div>
              {/* by  */}
              {/* <div className="flex flex-col lg:flex-row gap-y-6 lg:gap-y-0 gap-x-9">
          <div className="basis-[30%] [&>*>label]:text-sm lg:[&>*>label]:text-base">
            <FormInput
              name="e-post-varsler"
              label="E-post for varsler"
              className="bg-white rounded-lg border-2 border-gray-100 w-full py-2 lg:py-4 h-auto"
            />
          </div>
              </div> */}
              {/* fodselsdato  */}
            </div>
            <div className="my-5 flex items-center justify-between">
              <div className="mt-8 space-y-6">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={termsObject.term1}
                    onClick={() =>
                      setTermsObject((prev) => ({
                        ...prev,
                        term1: !prev.term1,
                      }))
                    }
                  />
                  <label
                    htmlFor="terms"
                    className="text-sm text-[#717171] font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Motta e-post ved nye auksjoner
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={termsObject.term2}
                    onClick={(e) =>
                      setTermsObject({
                        ...termsObject,
                        term2: !termsObject.term2,
                      })
                    }
                  />
                  <label
                    htmlFor="terms"
                    className="text-sm text-[#717171] font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Send meg e-post bud mottatt på mine auksjoner
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={termsObject.term3}
                    onClick={(e) =>
                      setTermsObject({
                        ...termsObject,
                        term3: !termsObject.term3,
                      })
                    }
                  />
                  <label
                    htmlFor="terms"
                    className="text-sm text-[#717171] font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Send meg e-post når det blir gitt høyre bud på auksjoner jeg
                    har gitt bud
                  </label>
                </div>
              </div>

              <Button
                className="text-base bg-[#06063E] py-3 px-8"
                type="submit"
                onClick={() => {}}
              >
                Bekreft endringer
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </ScrollArea>
  );
};

export default BusinessRegistrationEditForm;
