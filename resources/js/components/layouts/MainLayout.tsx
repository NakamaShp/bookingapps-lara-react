import React from "react";
import NavMain from "@/components/nav-main";
import NavFooter from "@/components/nav-footer";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { title: "Home", href: "/" },
    { title: "Booking", href: "/booking" },
    { title: "Contact", href: "/contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <NavMain items={navItems} />
      </header>

      <main className="flex-grow">{children}</main>

      <footer className="border-t mt-10">
        <NavFooter items={navItems} />
      </footer>
    </div>
  );
}
