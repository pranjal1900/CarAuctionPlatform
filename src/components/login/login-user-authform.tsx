"use client";

import Image from "next/image";
import FormInput from "../form-elements/form-input";
import { Button } from "../ui/button";
import { Form } from "../ui/form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "../ui/use-toast";
import api from "@/helpers/axios/axiosInstance";

export const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

type FormData = z.infer<typeof formSchema>;

const LoginUserAuthForm = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    const { email, password } = data;
    try {
      const res = await api.post("/api/user/login", { email, password });

      if (res.status === 401) {
        toast({
          title: "Login Failed",
          description: res.data.error,
          variant: "destructive",
        });
      }

      if (res.data.success === false) {
        toast({
          title: "Login Failed",
          description: res.data.error,
          variant: "destructive",
        });
      } else {
        if (typeof window !== "undefined") {
          localStorage.setItem("token", res.data.token || "");
          localStorage.setItem("name", res.data.name! || "");
          localStorage.setItem(
            "user",
            JSON.stringify({
              id: res.data.id,
              email: res.data.email,
              role: res.data.role,
              name: res.data.name,
            })
          );
        }
        toast({
          title: "Sign In Successful",
          description: "You have successfully signed in.",
        });
        router.push("/after-login");
      }

      setIsLoading(false);
    } catch (error) {
      console.error("Login Error:", error);
      setIsLoading(false);
      toast({
        title: "Login Failed",
        description: "User is not verified",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="w-full lg:w-1/2 pb-40 h-screen">
      <div className="md:pl-10 lg:pl-20 2xl:pl-40 lg:pr-32 flex flex-col justify-start items-start gap-24">
        <div className="mt-[28px] items-center  h-fit" style={{
          maxHeight: "57.47px",
        }}>
          <Link href="/">
            <Image src={"/logo.png"} alt="Anne" width={400} height={57.47} />
          </Link>
        </div>
        <div className="flex flex-col  gap-8">
          <h1 className="text-black font-roboto font-semibold text-lg md:text-xl xl:text-2xl 2xl:text-3xl  text-left">
            Log In <span className="font-neulis">to Car Auction Platform</span>
          </h1>
          <div className="">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <div>
                  <div className="mb-4 [&>div>label]:text-black [&>div>label]:block [&>div>label]:font-roboto [&>div>label]:text-sm">
                    <FormInput
                      label="Username (email address)"
                      name="email"
                      type="text"
                      className="bg-white rounded-lg border-2 border-[#EBEBEB] h-auto py-3 w-full text-black"
                    />
                  </div>
                  <div className="[&>div>label]:text-black [&>div>label]:block [&>div>label]:font-roboto [&>div>label]:text-sm">
                    <FormInput
                      name="password"
                      type="password"
                      label="Password"
                      className="bg-white text-black rounded-lg border-2 border-[#EBEBEB] h-auto py-3 w-full"
                    />
                    <p className="mt-1 text-[#FF003D] text-xs font-medium text-right">
                      <Link href="/forgot-password">Forgot password?</Link>
                    </p>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="text-sm xl:text-base bg-[#FF003D] py-4 my-6 block w-full h-auto font-medium"
                    >
                      LOG IN
                    </Button>
                    <p className="text-center text-black">
                      Don&apos;t have an account?{" "}
                      <Link
                        href={"/new-register"}
                        className="cursor-pointer text-[#FF003D] font-bold"
                      >
                        Register
                      </Link>
                    </p>
                  </div>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginUserAuthForm;
