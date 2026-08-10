import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { getUser } from "@/services/auth";

import React from "react";

export default async function CommonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();
  console.log("user data from common layout", user);
  return (
    <div>
      <Navbar user={user}></Navbar>

      {children}
      <Footer></Footer>
    </div>
  );
}
