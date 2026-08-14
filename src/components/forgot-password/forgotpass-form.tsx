"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "../ui/button";
import { Form } from "../ui/form";
import { useState } from "react";
import { toast } from "../ui/use-toast";
import api from "@/helpers/axios/axiosInstance";
import FormInput from "../form-elements/form-input";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

type FormData = z.infer<typeof formSchema>;

const ForgotPassForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values: FormData) => {
    setIsLoading(true);
    try {
      const res = await api.post("/api/user/forgot-password", {
        email: values.email,
      });

      if (res.data.success) {
        setSubmitted(true);
        toast({
          title: "Email Sent",
          description: "If an account exists with that email, a password reset link has been sent.",
        });
      } else {
        toast({
          title: "Error",
          description: res.data.error || "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="basis-[60%] pt-5 bg-white px-60"
      >
        <div>
          <div className="flex items-center mb-40">
            <Image src={"/logo.png"} alt="Car Auction Platform Logo" width={300} height={57} />
          </div>

          <div className="my-5 rounded-2xl shadow-2xl pb-10">
            <h3 className="bg-[#06063E] text-3xl rounded-t-2xl rounded-tr-2xl text-center text-white py-10">
              Reset Password
            </h3>
            <div className="mt-8 space-y-10 flex flex-col items-center px-10">
              {submitted ? (
                <div className="text-center text-black max-w-md">
                  <p className="text-green-600 font-semibold text-lg mb-2">✓ Check your inbox</p>
                  <p>
                    If an account exists with that email address, we&apos;ve sent a password reset link. Please check your email.
                  </p>
                </div>
              ) : (
                <>
                  <p className="max-w-md text-center text-black">
                    Enter your email address and we&apos;ll send you a link to reset your password.
                  </p>
                  <div className="w-3/4">
                    <FormInput
                      name="email"
                      label="Your email address*"
                      type="email"
                      className="rounded-full w-full h-auto py-5"
                    />
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="text-base bg-[#FF003D] font-inter px-20 h-auto py-5 mt-16 rounded-full w-full"
                    >
                      {isLoading ? "Sending..." : "Send Reset Link"}
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default ForgotPassForm;
