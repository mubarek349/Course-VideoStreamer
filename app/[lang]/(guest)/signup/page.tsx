"use client";
import React from "react";
import useAction from "@/hooks/useAction";
import { newUser } from "@/actions/common/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { signupSchema } from "@/lib/zodSchema";
import { z } from "zod";
import { Input } from "@heroui/react";
import Loading from "@/components/loading";
import { Button } from "@heroui/react";
import { addToast } from "@heroui/toast";

function Page() {
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
  });

  const [response, action, isLoading] = useAction(newUser, [
    ,
    (response) => {
      addToast({
        title: "Signup",
        description: response.message,
      });
    },
  ]);

  React.useEffect(() => {
    if (response?.message) {
      reset();
    }
  }, [response, reset]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-green-600 mb-6">
          Register
        </h1>
        <form
          onSubmit={handleSubmit(action)}
          className="flex flex-col gap-2"
          autoComplete="off"
        >
          <Input
            type="text"
            {...register("username")}
            placeholder="Username"
            className="w-full"
          />
          {errors.username && (
            <p className="text-red-500 text-sm mt-1">
              {errors.username?.message}
            </p>
          )}
          <Input
            type="tel"
            {...register("phone")}
            placeholder="Phone"
            className="w-full"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone?.message}</p>
          )}
          <Input
            type="password"
            {...register("password")}
            placeholder="Password"
            className="w-full"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password?.message}
            </p>
          )}
          <Button
            isDisabled={isLoading}
            color="secondary"
            variant="flat"
            type="submit"
            className="w-full mt-2"
          >
            {isLoading ? <Loading size={20} /> : "Signup"}
          </Button>
          <div className="mt-4 text-center">
            <span className="text-gray-600">Already have an account? </span>
            <a
              href="/en/login"
              className="text-green-600 font-semibold hover:underline"
            >
              Login
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Page;
