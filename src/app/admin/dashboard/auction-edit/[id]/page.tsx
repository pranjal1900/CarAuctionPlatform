"use client";

import { z } from "zod";

import FormButtonSelection from "@/components/form-elements/form-button-selection";
import FormEquipments from "@/components/form-elements/form-equipments";
import FormImages from "@/components/form-elements/form-images";
import FormInput from "@/components/form-elements/form-input";
import FormSelect from "@/components/form-elements/form-select";
import FormTextArea from "@/components/form-elements/form-textarea";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import FormFiles from "@/components/form-elements/form-files";

import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/use-toast"; // Make sure this import is present

// import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
// import { storage } from "@/config/firebaseConfig";
import { useEffect, useState } from "react";
import api from "@/helpers/axios/axiosInstance";
import ClipLoader from "react-spinners/ClipLoader";
import { isAyuctionOpen } from "@/actions/admin/auction/action";

// const imageSchema = z.object({
//   // lastModified: z.number(), // Validates that the 'url' field is a valid URL string
//   // lastModifiedDate: z.date().optional(), // Optional alt text field
//   // name: z.string().optional(), // Optional alt text field
//   // size: z.number().optional(), // Optional alt text field
//   // type: z.string().optional(), // Optional alt text field
//   // webkitRelativePath: z.string().optional(), // Optional alt text field
//   // Add more fields as needed
// });

const formSchema = z.object({
  carRegistrationNo: z.string().nonempty("Car registration number is required"),
  place: z.string().nonempty("Place is required"),
  description: z.string().nonempty("Description is required"),
  images: z.any(),
  // .nonempty("Images is Required")
  brand: z.string().nonempty("Brand is required"),
  model: z.string().nonempty("Model is required"),
  yearModel: z.string().nonempty("Year model is required"),
  kilometer: z.string().nonempty("Kilometer is required"),
  cylinderVolume: z.string().nonempty("Cylinder volume is required"),
  effect: z.string().nonempty("Effect is required"),
  color: z.string().nonempty("Color is required"),
  gearType: z.string().nonempty("Gear type is required"),
  operatingType: z.string().nonempty("Operating type is required"),
  minimumPrice: z.number(),
  fuel: z.string().nonempty("Fuel type is required"),
  descriptionCondition: z
    .string()
    .nonempty("Condition description is required"),
  equipment: z.array(z.string().nonempty("Equipment is required")),
  pdfs: z.any(),
  auctionTime: z.string().nonempty("Auction time is required"),
});

const NewAuction = () => {
  // 1. Define your form.
  const [loading, setLoading] = useState(false);
  const [choices, setChoices] = useState({
    equipment: [],
    fuel: [],
    color: [],
    gearType: [],
    city: [],
  });

  useEffect(() => {
    const f = async () => {
      const isAuctionOpen = await isAyuctionOpen();
      if(isAuctionOpen.isAuctionOpen===false){
        alert("Auksjonen er ikke åpen! (The auction is not open!)");
        router.push("/dashboard/my-auctions");
      }
    };
    f();
  }, []);

  const [genCondition, setGenCondition] = useState("");
  // Fetch choices data from the API
  useEffect(() => {
    const fetchChoices = async () => {
      setLoading(true);
      try {
        const response = await api.get("/api/admin/auction/choices");
        const data = response.data;
        setChoices(data);
        setLoading(false);
        setGenCondition(data.genCondition);
      } catch (error) {
        console.error("Error fetching choices:", error);
      }
    };

    fetchChoices();
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      images: [
        "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.pexels.com%2Fsearch%2Fred%2520car%2F&psig=AOvVaw0o82qff_P8SNja9yrOTfXV&ust=1726588911992000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCJib_Ijrx4gDFQAAAAAdAAAAABAE",
      ],
    },
  });

  // const queryClient = useQueryClient();
  // // const router = useRouter();
  // const { mutate: create, isPending: createIsPending } = useMutation({
  //   mutationFn: async (data: any) => {
  //     const res = await axiosInstance.post(`/auctions/create-auction`, data, {
  //       headers: {
  //         "Content-Type": "multipart/form-data",
  //       },
  //     });
  //     return res;
  //   },
  //   onSuccess: (res: any) => {
  //     // Invalidate and refetch
  //     queryClient.invalidateQueries({
  //       queryKey: [QueryKeys.CAR],
  //     });

  //     if (res.success) {
  //       toast({
  //         variant: "default",
  //         title: "New Car Auction Created Successfully",
  //         description: "Updated Profile",
  //       });

  //       // router.push("/dashboard/my-auctions");
  //     } else {
  //       toast({
  //         variant: "destructive",
  //         title: res.message,
  //         description: "There was a problem with your request.",
  //       });
  //     }
  //   },
  //   onError: (error: any) => {
  //     toast({
  //       variant: "destructive",
  //       title: "Uh oh! Something went wrong.",
  //       description: "There was a problem with your request.",
  //     });
  //   },
  // });

  // 2. Define a submit handler.

  // ...
  // const [uploading, setUploading] = useState(false);
  const router = useRouter();

  //   const uploadToFirebase = async (files:any) => {
  //     const uploadedUrls = [];

  //     for (const file of files) {
  //         const storageRef = ref(storage, `uploads/${file.file.name}`); // Use file.file.name to get the file name
  //         await uploadBytes(storageRef, file.file); // Upload the actual file
  //         const downloadUrl = await getDownloadURL(storageRef);
  //         uploadedUrls.push(downloadUrl);
  //     }

  //     // Extract data_url values from the input array
  //     const dataUrls = files.map((file: { data_url: any; }) => file.data_url);

  //     // console.log('Uploaded URLs: ', uploadedUrls);
  //     // console.log('Data URLs: ', dataUrls); // Optional: Log data URLs if needed

  //     return { uploadedUrls, dataUrls }; // Return both uploaded URLs and data URLs if needed
  // };
  const [pdfFiles, setPdfFiles] = useState<File[]>([]);

  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const handleImagesChange = (dataFiles: File[]) => {
    // Update state with the new array of data URLs
    setImageFiles(dataFiles);
    console.log("Data URLs from child:", dataFiles);

    // You can also perform other actions here, like sending data to a server
  };

  const handlePdfChange = (dataFiles: File[]) => {
    setPdfFiles(dataFiles);
    console.log("Data URLs from child:", dataFiles);
  };

  async function onSubmit(values: any) {
    try {
      setLoading(true);

      // Create a new FormData object
      const formData = new FormData();

      // Append non-file form data
      formData.append("carRegistrationNo", values.carRegistrationNo);
      formData.append("place", values.place);
      formData.append("description", values.description);
      formData.append("brand", values.brand);
      formData.append("model", values.model);
      formData.append("yearModel", values.yearModel);
      formData.append("kilometer", values.kilometer);
      formData.append("cylinderVolume", values.cylinderVolume);
      formData.append("effect", values.effect);
      formData.append("color", values.color);
      formData.append("gearType", values.gearType);
      formData.append("operatingType", values.operatingType);
      formData.append("minimumPrice", values.minimumPrice.toString()); // Ensure this is a string
      formData.append("fuel", values.fuel);
      formData.append("descriptionCondition", values.descriptionCondition);
      formData.append("auctionTime", values.auctionTime);

      // Append equipment as a JSON string (if it's an array)
      formData.append("equipment", JSON.stringify(values.equipment));

      // Append image files (assuming `imageFiles` is an array of File objects)
      imageFiles.forEach((file: File, index: number) => {
        formData.append(`images[${index}]`, file);
      });

      // Append PDF files (assuming `pdfFiles` is an array of File objects)
      pdfFiles.forEach((file: File, index: number) => {
        formData.append(`pdfs[${index}]`, file);
      });

      console.log("Form data prepared for submission");

      // Send the form data to your backend
      const response = await fetch("/api/seller/auction", {
        method: "POST",
        body: formData, // No need to stringify FormData
        credentials: "include",
      });

      const result = await response.json();

      if (result.status === 401) {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.message,
        });
        router.push("/login");
      }

      if (result.success) {
        toast({
          variant: "default",
          title: "Success!",
          description:
            "Auction created successfully. Redirecting to your auctions.",
        });
        router.push("/dashboard/my-auctions");
      } else {
        toast({
          variant: "destructive",
          title: "Failed to Create Auction",
          description:
            result.message || "There was a problem with your request.",
        });
      }

      setLoading(false);
    } catch (error) {
      console.error("Error in auction creation: ", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request. Please try again.",
      });
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <ClipLoader color="#FF003D" loading={loading} size={150} />
      </div>
    );
  }

  return (
    <ScrollArea className="h-full bg-white pl-6 rounded-2xl">
      <div className="flex-1 space-y-20 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-normal tracking-tight font-neulis">
            Ny auksjon - <span className="text-primaryred">bil</span>
          </h2>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="flex gap-x-8 [&>*>*>label]:text-lg">
              {/* <FormFiles
                name="images"
                label="File Upload"
                type="file"
                multiple
                placeholder="NA 12345"
                className="border-[#EBEBEB] py-6"
              /> */}
              <div className="basis-[25%]">
                <FormInput
                  name="carRegistrationNo"
                  label="Bilens regnr."
                  placeholder="NA 12345"
                  className="border-[#EBEBEB] py-6"
                />
              </div>
              <div className="basis-[25%]">
                <FormSelect
                  name="place"
                  label="Sted"
                  placeholder="Velg by"
                  className="border-[#EBEBEB]"
                  options={choices.city.map((type) => ({
                    label: type,
                    value: type,
                  }))}
                />
              </div>
              <div className="basis-[50%]">
                <FormInput
                  name="description"
                  label="Kort beskrivelse "
                  placeholder="ACC/Coating/ Ny service"
                  className="border-[#EBEBEB] py-6"
                />
              </div>
            </div>
            {/* <Alert className="bg-[#E8F9FF] px-10 border-none py-6">
              <AlertDescription className="text-lg text-black text-center">
                Last opp bilder ved å klikke her
                <span className="text-primaryred"> Last opp</span>
              </AlertDescription>
            </Alert> */}
            <FormImages
              name="images"
              label="Images"
              onImagesChange={handleImagesChange}
            />
            <div className="grid grid-cols-4 gap-8 [&>*>*>label]:text-lg">
              <div className="">
                <FormInput
                  name="brand"
                  label="Merke"
                  placeholder="NA 12345"
                  className="border-[#EBEBEB] py-6"
                />
              </div>
              <div className="">
                <FormInput
                  name="model"
                  label="Modell"
                  placeholder=" GLS 400"
                  className="border-[#EBEBEB] py-6"
                />
              </div>
              <div className="">
                <FormInput
                  name="yearModel"
                  label="Årsmodell"
                  placeholder="2020"
                  className="border-[#EBEBEB] py-6"
                />
              </div>
              <div className="">
                <FormInput
                  name="kilometer"
                  label="Kilometer"
                  placeholder="50.000 km"
                  className="border-[#EBEBEB] py-6"
                />
              </div>
              <div className="">
                <FormInput
                  name="cylinderVolume"
                  label="Sylindervolum"
                  placeholder=" 3.0"
                  className="border-[#EBEBEB] py-6"
                />
              </div>
              <div className="">
                <FormInput
                  name="effect"
                  label="Effekt"
                  placeholder=" 330 hk"
                  className="border-[#EBEBEB] py-6"
                />
              </div>
              <div className="">
                <FormSelect
                  name="color"
                  label="Farge"
                  placeholder="Velg farge"
                  className="border-[#EBEBEB]"
                  options={choices.color.map((color) => ({
                    label: color,
                    value: color,
                  }))}
                />
              </div>
              <div className="">
                <FormSelect
                  name="gearType"
                  label="Girtype"
                  placeholder="Automat"
                  className="border-[#EBEBEB]"
                  options={choices.gearType.map((type) => ({
                    label: type,
                    value: type,
                  }))}
                />
              </div>
              <div className=""></div>
              <div className="[&>*>label]:text-lg">
                <FormSelect
                  name="By"
                  label="By"
                  placeholder="Firehjulstrekk"
                  className="border-[#EBEBEB]"
                  options={choices.city.map((type) => ({
                    label: type,
                    value: type,
                  }))}
                />
              </div>
              <div className="[&>*>label]:text-lg">
                <FormInput
                  name="minimumPrice"
                  label="Minimum pris"
                  placeholder="100 000 kr"
                  type="number" // Add this line to specify it's a number input
                  className="border-[#EBEBEB]"
                />
              </div>
              <div className="[&>*>label]:text-lg">
                <FormSelect
                  name="fuel"
                  label="Drivstoff"
                  placeholder="Diesel"
                  className="border-[#EBEBEB]"
                  options={choices.fuel.map((fuel) => ({
                    label: fuel,
                    value: fuel,
                  }))}
                />
              </div>
            </div>
            <div className="[&>*>label]:text-lg">
              <FormTextArea
                name="descriptionCondition"
                label="Beskrivelse - tilstand og egenerklæring"
                placeholder="Legg inn"
              />
            </div>
            <FormEquipments
              label="Utstyr"
              name="equipment"
              equipments={choices.equipment}
            />
            <div className="space-y-2">
              {/* <Label className="text-lg">Dokumenter</Label>
              <Alert className="bg-[#E8F9FF] px-10 border-none py-6">
                <AlertDescription className="text-lg text-black text-center">
                  Last opp dokumenter
                  <span className="text-primaryred">(PDF)</span>
                </AlertDescription>
              </Alert> */}
              <FormFiles
                name="pdfs"
                label="Dokumenter"
                onFilesChange={handlePdfChange}
              />
            </div>
            <div className="space-y-4">
              {/* <Label className="text-lg text-navyblue block">
                Velg auksjonstid
              </Label> */}
              <FormButtonSelection
                name="auctionTime"
                label="Velg auksjonstid"
                options={["1", "3", "5", "10"]}
              />

              <div className="flex justify-center gap-x-5 !mt-10">
                <Button
                  type="submit"
                  className="text-xl font-medium hover:bg-[#008B65] bg-primaryred h-auto px-20 rounded-sm py-4"
                >
                  SEND FOR GODKJENNING
                </Button>
                <Button className="text-xl font-medium hover:bg-[#008B65] bg-[#0B5F7C] h-auto px-20 rounded-sm py-4">
                  Lagre som utkast
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </ScrollArea>
  );
};

export default NewAuction;
