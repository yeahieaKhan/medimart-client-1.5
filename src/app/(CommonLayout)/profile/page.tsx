import { redirect } from "next/navigation";
import React from "react";

const page = () => {
  redirect("/profile/wishlist");
};

export default page;
