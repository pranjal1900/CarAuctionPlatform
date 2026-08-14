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
// import { adminLogin } from "@/actions/admin/auth/action";
import api from "@/helpers/axios/axiosInstance";
// import axios from "axios";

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
    const res = await api.post("/api/admin/login", { email, password });

    if (res.data.success === false) {
      toast({
        title: "Login Failed",
        description: "Invalid email or password or user not verified yet",
        variant: "destructive",
      });
    } else {
        localStorage.setItem("token", res.data.token || "");
        localStorage.setItem("name", res.data.name! || "");
        localStorage.setItem("adminUser", JSON.stringify(res.data));
      toast({
        title: "Sign In Successful",
        description: "You have successfully signed in.",
      });
      
      router.push("/admin/dashboard");
    }

    setIsLoading(false);
  };
  return (
    <div className="w-full lg:w-1/2 pb-40 h-screen">
      <div className="md:pl-10 lg:pl-20 2xl:pl-40 lg:pr-32">
        <div className="mt-[10px] items-center mb-10">
          <Link href="/">
            <Image src={"/logo.png"} alt="Anne" width={400} height={57.47} />
          </Link>
        </div>
        <h1 className="text-black font-roboto font-semibold text-lg md:text-xl xl:text-2xl 2xl:text-3xl mb-20 text-left    2xl:mt-52">
          Log In <span className="font-neulis">to Car Auction Platform</span>
        </h1>
        <div className="lg:pl-10 xl:pl-20">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div>
                {/* 1st input */}
                <div className="mb-4 [&>div>label]:text-black [&>div>label]:block [&>div>label]:font-roboto [&>div>label]:text-sm">
                  <FormInput
                    label="Username (email address)"
                    name="email"
                    type="text"
                    className="bg-white rounded-lg border-2 border-[#EBEBEB] h-auto py-3 w-full text-black"
                  />
                </div>
                {/* 2nd input */}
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
                </div>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default LoginUserAuthForm;
