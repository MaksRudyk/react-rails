import * as React from "react";
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Button,
} from "@material-tailwind/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

export default function Dropdown({
  children,
  items,
  variant,
  size = "md",
  color = "blue",
  className = "",
  disabled = false,
}) {
  return (
    <Menu placement="bottom-start">
      <MenuHandler>
        <Button
          variant={variant}
          size={size}
          color={color}
          disabled={disabled}
          className={className}
          ripple={true}>
          {children}
        </Button>
      </MenuHandler>
      <MenuList
        className="
          max-h-60 min-w-[120px] overflow-auto
           bg-black/30 backdrop-blur-sm
          shadow-lg shadow-blue-gray-500/10
          focus:outline-none z-[1000] border border-gray-900
        ">
        {items && items.length > 0 ? (
          items.map((item, index) => (
            <MenuItem
              key={index}
              className="
                flex items-center gap-2 rounded-md px-3 py-2
                text-sm font-normal text-white focus:outline-none hover:bg-gray-900
                transition-colors duration-200
              ">
              {item}
            </MenuItem>
          ))
        ) : (
          <MenuItem disabled className="text-center text-blue-gray-400 py-4">
            No items available
          </MenuItem>
        )}
      </MenuList>
    </Menu>
  );
}
