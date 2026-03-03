"use client";

import Link from "next/link";
import React from "react";
import { headerData } from "../constants/data";
import { usePathname } from "next/navigation";

const HeaderMenu = () => {
  const pathname = usePathname();

  return (
    <div className="hidden md:inline-flex w-1/3 items-center gap-7 text-sm capitalize font-semibold text-gray-600">
      {headerData.map((item) => {
        const isActive = pathname === item.link;

        return (
          <Link
            key={item.title}
            href={item.link}
            className={`hover:text-shop_light_green hoverEffect relative group ${
              isActive ? "text-shop_light_green" : ""
            }`}
          >
            {item.title}
            <span
              className={`absolute bottom-0 left-0 h-0.5 bg-shop_light_green transition-transform duration-300 ${
                isActive
                  ? "w-full scale-x-100"
                  : "w-full scale-x-0 group-hover:scale-x-100"
              }`}
            />
          </Link>
        );
      })}
    </div>
  );
};

export default HeaderMenu;