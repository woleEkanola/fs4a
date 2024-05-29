
import { LuLayoutDashboard, LuBackpack, LuLayers, LuTestTubes, LuSave, LuHome } from "react-icons/lu";

export const stats = [
  {
    stat: 78,
    category: "Results",
    icon: <LuHome color='#18BA83' size={50} />
  },
  {
    stat: 20,
    category: "Products",
    icon: <LuBackpack color='#18BA83' size={50} />
  },
  {
    stat: 160,
    category: "Tests",
    icon: <LuTestTubes color='#18BA83' size={50} />
  },
];

export type Stats = (typeof stats)[number];
