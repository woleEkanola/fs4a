// NB: Do not add "use client" to this file if you want to build links
// using server side session data like user roles or permissions
import { LuLayoutDashboard } from "react-icons/lu";

export const links = [
  {
    name: "Home",
    url: "/app",
    icon: <LuLayoutDashboard className="size-5 mr-2" />
  },
];

export type Links = (typeof links)[number];
