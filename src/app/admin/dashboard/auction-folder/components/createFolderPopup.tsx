"use client";

import { z } from "zod";
import FormInput from "@/components/form-elements/form-input";
import FormImages from "@/components/form-elements/form-images";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react"; // For show/hide password icon
import ClipLoader from "react-spinners/ClipLoader";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/use-toast";
import api from "@/helpers/axios/axiosInstance";

const formSchema = z.object({
  folderName: z.string().nonempty("Folder name is required"),
  subtitle: z.string().nonempty("Subtitle is required"),
  description: z.string().nonempty("Description is required"),
  images: z.any(),
  businessCustomerOnly: z.boolean().optional(),
  passwordRequired: z.boolean().optional(),
  password: z
    .string()
    .optional()
    
});

const CreateFolderPopup = ({setShowPopup}:{
    setShowPopup: (value: boolean) => void;
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false); // Toggle for showing/hiding password
  const [imageFiles, setImageFiles] = useState<File[]>([]); // Image state management

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      folderName: "",
      subtitle: "",
      description: "",
      images: [],
      businessCustomerOnly: false,
      passwordRequired: false,
      password: "",
    },
  });

  const router = useRouter();

  const handleImagesChange = (dataFiles: File[]) => {
    setImageFiles(dataFiles);
  };

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("folderName", values.folderName);
      formData.append("subtitle", values.subtitle);
      formData.append("description", values.description);
      formData.append("businessCustomerOnly", values.businessCustomerOnly.toString());
      if (values.passwordRequired) {
        formData.append("password", values.password);
      }
      imageFiles.forEach((file: File, index: number) => {
        formData.append(`images[${index}]`, file);
      });

      const response = await fetch("/api/admin/auctionfolder", {
        method: "POST",
        body: formData, // No need to stringify FormData
        credentials: "include",
      }); 

      const result = await response.json();
      setLoading(false);

      if (result.success) {
        toast({
          variant: "default",
          title: "Success!",
          description: "Folder created successfully.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Failed to Create Folder",
          description: result.message || "There was a problem with your request.",
        });
      }
      setShowPopup(false);
    } catch (error) {
      console.error("Error in folder creation: ", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request. Please try again.",
      });
      setShowPopup(false);  
      setLoading(false);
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
    <div className="flex-1 space-y-4 p-2 md:p-8 pt-2 bg-white ">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-normal tracking-tight text-primaryred">Opprett ny mappe</h2>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          <div className="flex flex-col justify-center gap-4 [&>*>*>label]:text-lg">
            <div className="basis-[25%]">
              <FormInput
                name="folderName"
                label="Auksjon navn"
                placeholder="Folder name"
                className="border-[#EBEBEB] py-6"
                form={form as any}
              />
            </div>

            <div className="basis-[50%]">
              <FormInput
                name="subtitle"
                label="Undertekst"
                placeholder="Subtitle"
                className="border-[#EBEBEB] py-6"
                form={form as any}
                />
            </div>
            <div className="basis-[50%]">
              <FormInput
                name="description"
                label="Beskrivelse"
                placeholder="Description"
                className="border-[#EBEBEB] py-6"
                form={form as any}
                />
            </div>
          </div>

          <div>
            <h3>Regler:</h3>
            <div className="flex items-center gap-x-4">
              <input
                type="checkbox"
                {...form.register("businessCustomerOnly")}
                id="businessCustomerOnly"
                />
              <label htmlFor="businessCustomerOnly">Business customer only</label>
            </div>
            <div className="flex items-center gap-x-4">
              <input
                type="checkbox"
                {...form.register("passwordRequired")}
                id="passwordRequired"
                />
              <label htmlFor="passwordRequired">Password required</label>
            </div>

            {form.watch("passwordRequired") && (
                <div className="flex items-center gap-x-2">
                <FormInput
                  name="password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  className="border-[#EBEBEB] py-6"
                  form={form as any}
                  />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="cursor-pointer"
                  >
                  {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                </button>
              </div>
            )}
          </div>

          <FormImages
            name="images"
            label="Images"
            onImagesChange={handleImagesChange}
          />

          <div className="flex space-x-4 justify-center">
            <Button
              type="submit"
              className="text-xl font-medium hover:bg-[#008B65] bg-[#0B5F7C] h-auto px-5 rounded-sm py-4"
            >
              OPPRETT mappe
            </Button>
            <Button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="text-xl font-medium hover:bg-[#008B65] bg-primaryred h-auto px-5 rounded-sm py-4"

              onClickCapture={() => {
                setShowPopup(false);
              }}
            >
              AVBRUTT
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default CreateFolderPopup;
