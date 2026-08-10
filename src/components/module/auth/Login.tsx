"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { Eye, EyeOff, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";

import { toast } from "sonner";
import { loginUser } from "@/services/auth";
import { loginSchema } from "./loginschema";
import Swal from "sweetalert2";

// ================= Schema =================

type LoginFormValues = z.infer<typeof loginSchema>;

interface LoginProps {
  heading?: string;
  buttonText?: string;
  signupText?: string;
  signupUrl?: string;
  className?: string;
}

export default function Login({
  heading = "Welcome Back",
  buttonText = "Login",
  signupText = "Don't have an account?",
  signupUrl = "/register",
  className,
}: LoginProps) {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const result = await loginUser(data);

      console.log("Result", result);

      if (result?.token) {
        await Swal.fire({
          title: "Login Successful!",
          text: "Welcome back",
          icon: "success",
          confirmButtonText: "OK",
          timer: 2000,
        });

        router.push("/dashboard");
      } else {
        toast.error(result?.message || "Login failed");
      }
    } catch (error) {
      toast.error(error?.message || "Something went wrong");
    }
  };

  return (
    <section
      className={cn(
        "min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-4",
        className,
      )}
    >
      <div className="w-full max-w-md">
        {/* Logo */}

        <div className="text-center mb-8">
          <div
            className="
            mx-auto mb-4 flex h-16 w-16
            items-center justify-center
            rounded-2xl bg-primary
            text-primary-foreground
            shadow-xl
            "
          >
            <LogIn size={30} />
          </div>

          <h1 className="text-3xl font-bold text-white">{heading}</h1>

          <p className="mt-2 text-sm text-slate-400">
            Login to continue your account
          </p>
        </div>

        {/* Card */}

        <div
          className="
          rounded-3xl
          border border-white/20
          bg-white/10
          backdrop-blur-xl
          shadow-2xl
          p-8
          "
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}

            <div>
              <label className="text-white text-sm">Email</label>

              <Input
                className="mt-2"
                placeholder="Enter your email"
                {...register("email")}
              />

              {errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}

            <div>
              <label className="text-white text-sm">Password</label>

              <div className="relative mt-2">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  {...register("password")}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                  absolute right-3 top-1/2
                  -translate-y-1/2
                  "
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit Button */}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Logging..." : buttonText}
            </Button>
          </form>

          {/* Register */}

          <div
            className="
            mt-6 text-center
            text-sm text-slate-300
            "
          >
            {signupText}{" "}
            <Link
              href={signupUrl}
              className="
              text-primary
              font-semibold
              hover:underline
              "
            >
              Register
            </Link>
          </div>

          {/* Back Home */}

          <Button asChild variant="outline" className="w-full mt-4">
            <Link href="/">Back To Home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
