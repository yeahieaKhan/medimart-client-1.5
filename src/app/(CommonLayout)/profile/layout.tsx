"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const menus = [
    {
      title: "Wishlist",
      href: "/profile/wishlist",
    },
    {
      title: "Orders",
      href: "/profile/orderlist",
    },
    {
      title: "Address",
      href: "/profile/address",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto py-10">
      <div className="grid lg:grid-cols-4 gap-6">
        <aside className="border rounded-lg p-4">
          <nav className="space-y-2">
            {menus.map((menu) => {
              return (
                <Link
                  key={menu.href}
                  href={menu.href}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                    pathname === menu.href
                      ? "bg-black text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <span>{menu.title}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="lg:col-span-3 bg-amber-700">{children}</main>
      </div>
    </div>
  );
}
