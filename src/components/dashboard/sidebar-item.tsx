"use client";

import Link from "next/link";
import React from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

interface SidebarItemProps extends React.HTMLAttributes<HTMLAnchorElement> {
  href: string;
  icon: React.ReactNode;
  name: string;
  className?: string;
}

export function SidebarItem ({
  href,
  name,
  icon,
  className,
  ...props
}: SidebarItemProps) {
  const path = usePathname();

  return (
    <Link
      href={href}
      className={cn(
        `w-full !justify-start ${path.includes(href) ? "bg-slate-100" : ""}`,
        buttonVariants({ variant: "ghost" }),
        className
      )}
      {...props}
    >
      {icon}
      {name}
    </Link>

  );
}
