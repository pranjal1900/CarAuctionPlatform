import { z } from "zod";

export const userSchema = z.object({
  contactPerson: z
    .string()
    .min(2, { message: "Kontaktperson must be at least 2 characters long." }),
  email: z.string().email({ message: "Invalid email format." }),
  contactNo: z
    .string()
    .min(10, { message: "Phone number must be at least 10 digits long." }),
  postalNo: z
    .string()
    .min(4, { message: "Postal code must be at least 4 digits long." }),
  address: z
    .string()
    .min(5, { message: "Address must be at least 5 characters long." }),
  city: z
    .string()
    .min(2, { message: "City must be at least 2 characters long." }),
  dateOfBirth: z
    .string()
    .min(10, { message: "Please enter a valid birth date." }), // YYYY-MM-DD
  emailForNotifications: z.string().email({ message: "Invalid email format." }), // Optional field for notifications
});
