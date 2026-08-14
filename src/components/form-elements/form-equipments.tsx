"use client";

import { useFormContext, Controller } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ComponentProps, useState } from "react";

interface FormEquipmentsProps extends ComponentProps<"div"> {
  name: string;
  label?: string;
  equipments: string[];
  required?: boolean;
  disabled?: boolean;
}

const FormEquipments = ({
  name,
  label,
  equipments,
  required = false,
  disabled = false,
  ...props
}: FormEquipmentsProps) => {
  const { control, setValue } = useFormContext();
  const [selectedEquipments, setSelectedEquipments] = useState<string[]>([]);

  // Function to handle toggling the selection of equipment
  const toggleEquipment = (equipment: string) => {
    const updatedSelection = selectedEquipments.includes(equipment)
      ? selectedEquipments.filter((item) => item !== equipment)
      : [...selectedEquipments, equipment];

    setSelectedEquipments(updatedSelection);
    setValue(name, updatedSelection); // Update the form value
  };

  // Function to chunk the equipments array into sub-arrays of four items each
  const chunkArray = (array: string[], chunkSize: number) => {
    const results = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      results.push(array.slice(i, i + chunkSize));
    }
    return results;
  };

  // Split the equipments array into chunks of four
  const equipmentChunks = chunkArray(equipments, 4);

  return (
    <FormField
      control={control}
      name={name}
      render={() => (
        <FormItem>
          {label && (
            <FormLabel className="text-lg font-bold mb-5 block">
              {label} {required && <span className="text-red-500">*</span>}
            </FormLabel>
          )}
          <FormControl>
            <div
              className={`grid grid-cols-4 gap-y-5 text-[#717171] ${
                disabled ? "opacity-50 cursor-not-allowed" : ""
              }`}
              {...props}
            >
              {equipmentChunks.map((chunk, chunkIndex) => (
                <div key={chunkIndex} className="space-y-4">
                  {chunk.map((equipment, index) => (
                    <div className="flex gap-4" key={index}>
                    <button
                      key={index}
                      type="button"
                      onClick={() => toggleEquipment(equipment)}
                      className={`px-4 py-2 border rounded-lg ${
                        selectedEquipments.includes(equipment)
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-black"
                      } ${disabled ? "cursor-not-allowed" : ""}`}
                      disabled={disabled}
                      >
                      {equipment}
                    </button>
                  </div>
                  ))}
                </div>
              ))}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormEquipments;
