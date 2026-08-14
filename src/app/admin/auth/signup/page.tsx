"use client";

import { useForm } from "react-hook-form";
import FormFloatingInput from "@/components/form-elements/form-floating-input";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import FormFloatingSelect from "@/components/form-elements/form-floating-select";
import { useEffect, useState } from "react";
import ValidationMessage from "@/components/ui/validation-message";
import { signup } from "@/actions/admin/auth/action";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/use-toast";

const formSchema = {
  email: {
    required: "Email is required",
    validate: (value: string) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value) || "Invalid email format";
    },
  },
  password: {
    required: "Password is required",
    validate: (value: string) => {
      const validations = [
        { regex: /.{12,}/, message: "Minst 12 tegn" },
        { regex: /[a-z]/, message: "Minst 1 liten bokstav" },
        { regex: /[A-Z]/, message: "Minst 1 stor bokstav" },
        { regex: /\d/, message: "Minst 1 tall" },
        {
          regex: /[!\"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/,
          message: "Minst 1 symbol (!“#$%&‘()*+,-./:;<=>?@[]^_`{|}~)",
        },
      ];

      for (const { regex, message } of validations) {
        if (!regex.test(value)) {
          return message;
        }
      }

      return true;
    },
  },
  admin: {
    name: {
      firstName: { required: "First name is required" },
      lastName: { required: "Last name is required" },
    },
    socialSecurityNo: {
      required: "Social Security Number is required",
      validate: (value: string) =>
        value.length >= 9 ||
        "Social Security Number must be at least 9 characters",
    },
    contactNo: {
      required: "Contact number is required",
      validate: (value: string) =>
        value.length >= 10 || "Contact number must be at least 10 digits",
    },
    role: { required: "Role is required" },
  },
  confirmPassword: {
    required: "Bekreft passordet er påkrevd",
    validate: (value: string, context: any) =>
      value === context.password || "Passordene samsvarer ikke",
  },
};

const AdminList = () => {
  const router = useRouter();
  const form = useForm<{ password: string }>({
    defaultValues: {},
  });

  // Submit handler
  async function onSubmit(values: any) {
    console.log(values);
    const res = await signup(values);

    const user = res.user;

    if (typeof window !== "undefined") {
      localStorage.setItem(
        "adminUser",
        JSON.stringify({
          name: user.firstName + " " + user.lastName,
          email: user.email,
          role: user.role,
          id: user.id,
        })
      );
    }

    if (res.success) {
      toast({
        title: "Sign Up Successful",
        description: "You have successfully signed up.",
      });
      router.push("/admin/auth/login");
    } else {
      toast({
        title: "Sign Up Failed",
        description: res.error,
        variant: "destructive",
      });
    }
  }

  const { watch } = form;

  const [validations, setValidations] = useState({
    length: false,
    lowercase: false,
    uppercase: false,
    number: false,
    symbol: false,
  });

  const password = watch("password", "");

  const validatePassword = (value: string) => {
    const validationStatus = {
      length: value.length >= 12,
      lowercase: /[a-z]/.test(value),
      uppercase: /[A-Z]/.test(value),
      number: /\d/.test(value),
      symbol: /[!\"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/.test(value),
    };
    setValidations(validationStatus);
    return Object.values(validationStatus).every(Boolean);
  };

  useEffect(() => {
    validatePassword(password);
  }, [password]);

  return (
    <ScrollArea className="h-full pl-6 m-10 ">
      <div className="mb-6 space-y-8">
        <h2 className="text-2xl font-bold tracking-tight">Ny admin</h2>
      </div>
      <div className="flex-1 p-4 md:p-8 pt-6 bg-white rounded-2xl">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-10 mt-10 px-60"
          >
            <div className="flex gap-x-5 [&>div]:basis-1/2">
              <FormFloatingInput
                label="Fornavn"
                name="admin.name.firstName"
                labelClassName="ml-4 text-base top-1 peer-focus:top-1 text-lg text-black"
                inputClassName="rounded-full focus:border-[#6BA5B8] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto py-4 text-lg pl-6"
              />
              <FormFloatingInput
                label="Etternavn"
                name="admin.name.lastName"
                labelClassName="ml-4 text-base top-1 peer-focus:top-1 text-lg text-black"
                inputClassName="rounded-full focus:border-[#6BA5B8] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto py-4 text-lg pl-6"
              />
            </div>
            <div className="flex gap-x-5 [&>div]:basis-1/2">
              <FormFloatingInput
                label="Personnummer"
                name="admin.socialSecurityNo"
                labelClassName="ml-4 text-base top-1 peer-focus:top-1 text-lg text-black"
                inputClassName="rounded-full focus:border-[#6BA5B8] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto py-4 text-lg pl-6"
              />
              <FormFloatingSelect
                name="admin.role"
                label="Rolle"
                options={[{ label: "Admin", value: "admin" }]}
                labelClassName="ml-4 text-base top-1 peer-focus:top-1 text-lg text-black"
                selectClassName="rounded-full focus:border-[#6BA5B8] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto py-4 text-lg pl-6"
              />
            </div>
            <FormFloatingInput
              label="Mobilnummer"
              name="admin.contactNo"
              labelClassName="ml-4 text-base top-1 peer-focus:top-1 text-lg text-black"
              inputClassName="rounded-full focus:border-[#6BA5B8] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto py-4 text-lg pl-6"
            />
            <FormFloatingInput
              label="Din e-post*"
              name="email"
              labelClassName="ml-4 text-base top-1 peer-focus:top-1 text-lg text-black"
              inputClassName="rounded-full focus:border-[#6BA5B8] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto py-4 text-lg pl-6"
            />
            <FormFloatingInput
              label="Passord*"
              name="password"
              labelClassName="ml-4 text-base top-1 peer-focus:top-1 text-lg text-black"
              inputClassName="rounded-full focus:border-[#6BA5B8] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto py-4 text-lg pl-6"
            />
            <FormFloatingInput
              label="Gjenta passord*"
              name="confirmPassword"
              labelClassName="ml-4 text-base top-1 peer-focus:top-1 text-lg text-black"
              inputClassName="rounded-full focus:border-[#6BA5B8] focus-visible:ring-0 focus-visible:ring-offset-0 h-auto py-4 text-lg pl-6"
            />
            <div className="space-y-4">
              <label htmlFor="">Passord styrke</label>
              <div className="flex gap-x-5">
                <Separator className="basis-[33%] h-1 rounded-2xl" />
                <Separator className="basis-[33%] h-1 rounded-2xl" />
                <Separator className="basis-[33%] h-1 rounded-2xl" />
              </div>
            </div>
            <ValidationMessage validations={validations} />
            <div className="mt-8">
              <Button
                type="submit"
                className="text-xl font-inter bg-[#263238] px-32 h-auto py-4 rounded-full mt-6"
              >
                Opprett ansatt
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </ScrollArea>
  );
};

export default AdminList;
