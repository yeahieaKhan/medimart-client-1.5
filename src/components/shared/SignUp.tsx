"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { User, Mail, Lock, UserPlus, Eye, EyeOff } from "lucide-react";

interface SignupProps {
  heading?: string;
  buttonText?: string;
  loginText?: string;
  loginUrl?: string;
  className?: string;
}

const Signup = ({
  heading = "Create Account",
  buttonText = "Sign Up",
  loginText = "Already have an account?",
  loginUrl = "/login",
  className,
}: SignupProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <section
      className={cn(
        "min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-4",
        className,
      )}
    >
      <div className="w-full max-w-sm">
        {/* Top */}

        <div className="text-center mb-8">
          <div
            className="
            mx-auto mb-4
            flex h-16 w-16
            items-center justify-center
            rounded-2xl
            bg-primary
            text-primary-foreground
            shadow-xl
            "
          >
            <UserPlus size={30} />
          </div>

          <h1 className="text-3xl font-bold text-white">{heading}</h1>

          <p className="mt-2 text-sm text-slate-400">Create your new account</p>
        </div>

        {/* Card */}

        <div
          className="
          rounded-3xl
          bg-white/10
          backdrop-blur-xl
          border border-white/20
          shadow-2xl
          p-6 sm:p-8
          "
        >
          <form className="space-y-5">
            {/* Name */}

            <div>
              <label className="block mb-2 text-sm text-white">Full Name</label>

              <div className="relative">
                <User
                  size={18}
                  className="
                  absolute
                  left-3
                  top-3.5
                  text-slate-400
                  "
                />

                <Input
                  type="text"
                  placeholder="John Doe"
                  className="
                  h-12
                  pl-10
                  rounded-xl
                  bg-white/10
                  border-white/20
                  text-white
                  placeholder:text-slate-400
                  "
                  required
                />
              </div>
            </div>

            {/* Email */}

            <div>
              <label className="block mb-2 text-sm text-white">Email</label>

              <div className="relative">
                <Mail
                  size={18}
                  className="
                  absolute
                  left-3
                  top-3.5
                  text-slate-400
                  "
                />

                <Input
                  type="email"
                  placeholder="example@gmail.com"
                  className="
                  h-12
                  pl-10
                  rounded-xl
                  bg-white/10
                  border-white/20
                  text-white
                  placeholder:text-slate-400
                  "
                  required
                />
              </div>
            </div>

            {/* Password */}

            <div>
              <label className="block mb-2 text-sm text-white">Password</label>

              <div className="relative">
                <Lock
                  size={18}
                  className="
                  absolute
                  left-3
                  top-3.5
                  text-slate-400
                  "
                />

                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="********"
                  className="
                  h-12
                  pl-10
                  pr-12
                  rounded-xl
                  bg-white/10
                  border-white/20
                  text-white
                  placeholder:text-slate-400
                  "
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                  absolute
                  right-3
                  top-3
                  text-slate-400
                  hover:text-white
                  "
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}

            <div>
              <label className="block mb-2 text-sm text-white">
                Confirm Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="
                  absolute
                  left-3
                  top-3.5
                  text-slate-400
                  "
                />

                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="********"
                  className="
                  h-12
                  pl-10
                  pr-12
                  rounded-xl
                  bg-white/10
                  border-white/20
                  text-white
                  placeholder:text-slate-400
                  "
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="
                  absolute
                  right-3
                  top-3
                  text-slate-400
                  hover:text-white
                  "
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Button */}

            <Button
              type="submit"
              className="
              w-full
              h-12
              rounded-xl
              text-base
              font-semibold
              bg-gradient-to-r
              from-blue-600
              to-purple-600
              hover:opacity-90
              transition
              "
            >
              {buttonText}
            </Button>
          </form>

          {/* Login */}

          <p
            className="
            mt-6
            text-center
            text-sm
            text-slate-400
            "
          >
            {loginText}{" "}
            <a
              href={loginUrl}
              className="
              text-blue-400
              font-semibold
              hover:underline
              "
            >
              Login
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export { Signup };
