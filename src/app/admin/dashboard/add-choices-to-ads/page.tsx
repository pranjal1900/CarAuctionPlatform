"use client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/use-toast";
import api from "@/helpers/axios/axiosInstance";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const QuilTextEditor = dynamic(
  () => import("../../../../components/text-editor/quil-text-editor"),
  {
    ssr: false,
  }
);

const AdminList = () => {
  type ChoiceCategories = "equipment" | "color" | "gearType" | "fuel" | "city" ;

  interface Choices {
    equipment: string[];
    color: string[];
    gearType: string[];
    fuel: string[];
    city: string[];
    [key: string]: string[]; // Index signature for dynamic categories
  }

  interface NewItem {
    equipment: string;
    color: string;
    gearType: string;
    fuel: string;
    city: string;
    [key: string]: string; // Index signature for dynamic inputs
  }

  const [choices, setChoices] = useState<Choices>({
    equipment: [],
    color: [],
    gearType: [],
    fuel: [],
    city: [],
  });

  const [newItem, setNewItem] = useState<NewItem>({
    equipment: "",
    color: "",
    gearType: "",
    fuel: "",
    city: "",
  });

  const [genCondition, setGenCondition] = useState<string>(""); // State to hold general condition content from QuilTextEditor

  useEffect(() => {
    const fetchChoices = async () => {
      const res = await api.get("/api/admin/auction/choices");
      setChoices(res.data);
      setGenCondition(res.data.genCondition);
    };
    fetchChoices();
  }, []);

  const handleAddItem = (category: string) => {
    if (newItem[category].trim() === "") {
      alert("Item cannot be empty");
      return; // Prevent adding if input is empty
    }
    setChoices((prevChoices: any) => ({
      ...prevChoices,
      [category]: [...prevChoices[category], newItem[category]],
    }));
    setNewItem((prevNewItem) => ({ ...prevNewItem, [category]: "" }));
  };

  const handleRemoveItem = (category: string, index: number) => {
    setChoices((prevChoices: any) => ({
      ...prevChoices,
      [category]: prevChoices[category].filter(
        (_: string, idx: number) => idx !== index
      ),
    }));
  };

  const handleGenConditionChange = (content: string) => {
    setGenCondition(content);
  };

  const handleSubmission = async () => {
    const res = await api.post("/api/admin/auction/choices", {
      ...choices,
      genCondition,
    });

      if(res.data.success) {
        toast({
          title: "Success",
          description: "Choices added successfully",
        });
      }
      else{
        toast({
          title: "Error",
          description: "Failed to add choices",
        });
      }
    }
  return (
    <ScrollArea className="h-full lg:pl-6 m-10">
      <div className="mb-6 space-y-8">
        <h2 className="text-2xl font-bold tracking-tight">Legg til</h2>
      </div>

      <div className="flex-1 space-y-10 p-4 md:p-8 pt-6 bg-white rounded-2xl">
        <div className="space-y-20">
          <div>
            <Label className="text-lg font-bold mb-10 block text-primaryred">
              Utstyr (Equipment)
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-y-2 gap-x-4 text-[#717171]">
              {choices.equipment.map((item: string, index: number) => (
                <div
                  key={index}
                  className="space-y-2 flex flex-col w-min justify-center items-center"
                >
                  <p>{item}</p>
                  <Button onClick={() => handleRemoveItem("equipment", index)}>
                    Remove
                  </Button>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <input
                type="text"
                value={newItem.equipment}
                onChange={(e) =>
                  setNewItem({ ...newItem, equipment: e.target.value })
                }
                placeholder="Add new equipment"
                className="border px-2 py-1 rounded"
              />
              <Button
                className="ml-2"
                onClick={() => handleAddItem("equipment")}
              >
                Add
              </Button>
            </div>
          </div>

          {/* Similar sections for Color, GearType, etc. */}
          {/* Dynamic Color */}
          <div>
            <Label className="text-lg font-bold mb-10 block text-primaryred">
              Farge (Color)
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-y-2 gap-x-4 text-[#717171]">
              {choices.color.map((item: string, index: number) => (
                <div key={index} className="space-y-2 ">
                  <div className="flex flex-col w-min justify-center items-center">
                  <p>{item}</p>
                  <Button onClick={() => handleRemoveItem("color", index)}>
                    Remove
                  </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <input
                type="text"
                value={newItem.color}
                onChange={(e) =>
                  setNewItem({ ...newItem, color: e.target.value })
                }
                placeholder="Add new color"
                className="border px-2 py-1 rounded"
              />
              <Button className="ml-2" onClick={() => handleAddItem("color")}>
                Add
              </Button>
            </div>
          </div>

          <div>
            <Label className="text-lg font-bold mb-10 block text-primaryred">
              Girtype (Gear Type)
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-y-2 gap-x-4 text-[#000000]">
              {choices.gearType.map((item: string, index: number) => (
                <div key={index} className="space-y-2 flex flex-col w-min justify-center items-center">
                  <p>{item}</p>
                  <Button onClick={() => handleRemoveItem("gearType", index)}>
                    Remove
                  </Button>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <input
                type="text"
                value={newItem.gearType}
                onChange={(e) =>
                  setNewItem({ ...newItem, gearType: e.target.value })
                }
                placeholder="Add new gear type"
                className="border px-2 py-1 rounded"
              />
              <Button
                className="ml-2"
                onClick={() => handleAddItem("gearType")}
              >
                Add
              </Button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-x-20">
            <div className="basis-full lg:basis-[30%]">
              <Label className="text-lg font-bold mb-10 block text-primaryred">
                By (City)
              </Label>
              <div className="flex justify-between gap-5 text-[#1c1b1b]">
                {choices.city.map((item: string, index: number) => (
                  <div key={index} className="space-y-2 flex flex-col w-min justify-center items-center">
                    <p>{item}</p>
                    <Button onClick={() => handleRemoveItem("city", index)}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <input
                  type="text"
                  value={newItem.city}
                  onChange={(e) =>
                    setNewItem({ ...newItem, city: e.target.value })
                  }
                  placeholder="Add new city"
                  className="border px-2 py-1 rounded"
                />
                <Button className="ml-2" onClick={() => handleAddItem("city")}>
                  Add
                </Button>
              </div>
            </div>
            <Separator orientation="vertical" className="h-full w-[2px]" />
          </div>

          <div>
            <Label className="text-lg font-bold mb-10 block text-primaryred">
              General Condition
            </Label>
            <QuilTextEditor content={genCondition} onChange={handleGenConditionChange} />
            <Button
              className="bg-[#263238] rounded-full font-inter font-normal text-base mt-60 lg:mt-20 px-10"
              onClick={() =>handleSubmission()} 
            >
              Save
            </Button>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

export default AdminList;
