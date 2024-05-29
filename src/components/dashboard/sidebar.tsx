"use client";

import { BaseSyntheticEvent } from "react";
import { IoLogOutOutline } from "react-icons/io5";
import { type Link, SidebarItem } from ".";

interface SidebarProps {
  title?: string;
  links: Link[];
  logout: (e: BaseSyntheticEvent) => void;
  hideLogout?: boolean;
}

export function Sidebar ({ logout, links, title, hideLogout }: SidebarProps) {
  return (
    <div className="flex grow flex-col justify-between bg-white relative px-3 py-4">
      <div className="space-y-3">
        <p style={{fontWeight: "bolder", fontSize: "26px", color: "#007B51", marginLeft: "8px"}}>FS4A</p>
        <div className="px-4">
          {
            title && (
              <h2 className="text-lg font-semibold">
                {title}
              </h2>
            )
          }
        </div>
        <div className="space-y-1" style={{marginTop: "50px"}} >
          {links.map((item, i) => (
            <SidebarItem
              key={`${item.name}-${i}`}
              href={item.url}
              name={item.name}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
      <div className="space-y-1">
        {
          !hideLogout && (
            <SidebarItem
              href="#"
              name="Logout"
              icon={<IoLogOutOutline className="mr-2 w-6 h-6" />}
              onClick={logout}
            />
          )
        }
      </div>
    </div>
  );
}
