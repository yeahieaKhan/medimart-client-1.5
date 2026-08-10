// "use client";

// import Image from "next/image";
// import { Button } from "../ui/button";
// import { LogOut, Menu, CircleX, LayoutDashboard } from "lucide-react";
// import Link from "next/link";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// import { useState, useEffect } from "react";

// export default function Navbar({ user:any }) {
//   const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   console.log("user data from navbar", user);

//   const handleLogOut = () => {
//     // logout();
//     // setIsLoading(true);
//     // if (protectedRoutes.some((route) => pathname.match(route))) {
//     //   router.push("/");
//     // }
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       if (isMegaMenuOpen) {
//         setIsMegaMenuOpen(false);
//       }
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [isMegaMenuOpen]);

//   return (
//     <header className="border-b bg-secondary w-full sticky top-0 z-50">
//       <div className="container mx-auto px-4">
//         {/* Top Bar */}
//         <div className="flex justify-between items-center h-16">
//           {/* Logo and Mobile Menu Button */}
//           <div className="flex items-center gap-4">
//             <button
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               className="md:hidden p-2 rounded-md hover:bg-gray-100"
//             >
//               {isMobileMenuOpen ? (
//                 <CircleX className="text-primary" size={20} />
//               ) : (
//                 <Menu className="text-primary" size={20} />
//               )}
//             </button>

//             <Link href="/" className="shrink-0">
//               <div className="relative w-30 h-10 md:w-40 md:h-16">
//                 <Image
//                   src="/logo.png"
//                   alt="SwiftCart Logo"
//                   fill
//                   className="object-contain"
//                   sizes="(max-width: 768px) 7rem, (max-width: 1024px) 10rem, 12rem"
//                 />
//               </div>
//             </Link>
//           </div>
//           <div className="hidden md:flex items-center gap-6">
//             <Link href="/" className="text-primary font-medium  ">
//               Home
//             </Link>

//             <Link href="/shop" className="text-primary font-medium ">
//               shop
//             </Link>

//             <Link href="/about" className="text-primary font-medium ">
//               About Us
//             </Link>
//           </div>

//           {/* Right Side Navigation */}
//           <nav className="flex items-center gap-2">
//             <div>
//               <DropdownMenu>
//                 <DropdownMenuTrigger>
//                   <Avatar>
//                     <AvatarFallback className="text-2xl font-bold bg-indigo-500 text-white cursor-pointer">
//                       X
//                     </AvatarFallback>
//                   </Avatar>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent className="min-w-[200px]">
//                   <DropdownMenuLabel>My Account</DropdownMenuLabel>
//                   <DropdownMenuSeparator />
//                   <DropdownMenuItem>
//                     <Link href="/profile">Profile</Link>
//                   </DropdownMenuItem>
//                   <DropdownMenuItem>
//                     <Link href="/profile/orderlist">Order Details</Link>
//                   </DropdownMenuItem>
//                   <DropdownMenuItem>
//                     <Link href="/profile/address">Delivery Address</Link>
//                   </DropdownMenuItem>
//                   <DropdownMenuItem>
//                     <Link href="/profile/wishlist">Wishlist</Link>
//                   </DropdownMenuItem>
//                   <DropdownMenuSeparator />
//                   <DropdownMenuItem
//                     className=" cursor-pointer focus:bg-red-50"
//                     onClick={handleLogOut}
//                   >
//                     <LayoutDashboard className="mr-2 h-4 w-4" />
//                     <span>Dashboard</span>
//                   </DropdownMenuItem>

//                   <DropdownMenuSeparator />
//                   <DropdownMenuItem
//                     className="text-red-500 cursor-pointer focus:bg-red-50"
//                     onClick={handleLogOut}
//                   >
//                     <LogOut className="mr-2 h-4 w-4" />
//                     <span>Log Out</span>
//                   </DropdownMenuItem>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             </div>

//             <div>
//               <Link href="/login">
//                 <Button
//                   className="rounded-full bg-primary text-secondary font-semibold hover:text-primary hover:bg-secondary hover:border-primary"
//                   variant="outline"
//                 >
//                   {user ? "Logout" : "Login"}
//                 </Button>
//               </Link>
//             </div>
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "../ui/button";

import { LogOut, Menu, CircleX, LayoutDashboard } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

/* =========================
   User Type
========================= */

interface User {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

/* =========================
   Navbar Props
========================= */

interface NavbarProps {
  user: User | null;
}

/* =========================
   Navbar
========================= */

export default function Navbar({ user }: NavbarProps) {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  console.log("user data from navbar:", user);

  /* =========================
     Logout
  ========================= */

  const handleLogOut = () => {
    // TODO:
    // logout logic এখানে করবে
  };

  /* =========================
     Close Mega Menu On Scroll
  ========================= */

  useEffect(() => {
    const handleScroll = () => {
      if (isMegaMenuOpen) {
        setIsMegaMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMegaMenuOpen]);

  /* =========================
     User Initial
  ========================= */

  const userInitial = user?.name;

  return (
    <header className="w-full border-b bg-white">
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-20 px-4">
          {/* =========================
              Left Side
          ========================= */}

          <div className="flex items-center gap-2">
            {/* Mobile Menu Button */}

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md hover:bg-gray-100"
            >
              {isMobileMenuOpen ? (
                <CircleX className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

            {/* Logo */}

            <Link href="/" className="shrink-0">
              <div className="relative w-30 h-10 md:w-40 md:h-16">
                <Image
                  src="/logo.png"
                  alt="SwiftCart Logo"
                  fill
                  className="object-contain"
                  sizes="
                    (max-width: 768px) 7rem,
                    (max-width: 1024px) 10rem,
                    12rem
                  "
                />
              </div>
            </Link>
          </div>

          {/* =========================
              Desktop Navigation
          ========================= */}

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-primary font-medium">
              Home
            </Link>

            <Link href="/shop" className="text-primary font-medium">
              Shop
            </Link>

            <Link href="/about" className="text-primary font-medium">
              About Us
            </Link>
          </div>

          {/* =========================
              Right Side Navigation
          ========================= */}

          <nav className="flex items-center gap-2">
            {/* =========================
                User Dropdown
            ========================= */}

            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button type="button" className="rounded-full outline-none">
                    <Avatar>
                      <AvatarFallback
                        className="
                          text-2xl
                          font-bold
                          bg-indigo-500
                          text-white
                          cursor-pointer
                        "
                      >
                        {userInitial}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="min-w-[220px]">
                  {/* Account */}

                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span className="font-semibold">{user.name}</span>

                      <span className="text-xs text-muted-foreground">
                        {user.email}
                      </span>
                    </div>
                  </DropdownMenuLabel>

                  <DropdownMenuSeparator />

                  {/* Profile */}

                  <DropdownMenuItem asChild>
                    <Link href="/profile">Profile</Link>
                  </DropdownMenuItem>

                  {/* Orders */}

                  <DropdownMenuItem asChild>
                    <Link href="/profile/orderlist">Order Details</Link>
                  </DropdownMenuItem>

                  {/* Address */}

                  <DropdownMenuItem asChild>
                    <Link href="/profile/address">Delivery Address</Link>
                  </DropdownMenuItem>

                  {/* Wishlist */}

                  <DropdownMenuItem asChild>
                    <Link href="/profile/wishlist">Wishlist</Link>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  {/* Dashboard */}

                  <DropdownMenuItem asChild>
                    <Link href="/dashboard">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  {/* Logout */}

                  <DropdownMenuItem
                    className="
                      text-red-500
                      cursor-pointer
                      focus:bg-red-50
                      focus:text-red-500
                    "
                    onClick={handleLogOut}
                  >
                    <LogOut className="mr-2 h-4 w-4" />

                    <span>Log Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* =========================
                Login / Logout Button
            ========================= */}

            {user ? (
              <Button
                onClick={handleLogOut}
                className="
                  rounded-full
                  bg-primary
                  text-secondary
                  font-semibold
                  hover:text-primary
                  hover:bg-secondary
                  hover:border-primary
                "
                variant="outline"
              >
                Logout
              </Button>
            ) : (
              <Link href="/login">
                <Button
                  className="
                    rounded-full
                    bg-primary
                    text-secondary
                    font-semibold
                    hover:text-primary
                    hover:bg-secondary
                    hover:border-primary
                  "
                  variant="outline"
                >
                  Login
                </Button>
              </Link>
            )}
          </nav>
        </div>

        {/* =========================
            Mobile Menu
        ========================= */}

        {isMobileMenuOpen && (
          <div className="md:hidden border-t px-4 py-4">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary font-medium"
              >
                Home
              </Link>

              <Link
                href="/shop"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary font-medium"
              >
                Shop
              </Link>

              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-primary font-medium"
              >
                About Us
              </Link>

              {user && (
                <Link
                  href="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-primary font-medium"
                >
                  Profile
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
