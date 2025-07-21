import * as React from "react";
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Button,
} from "@material-tailwind/react";

export default function Dropdown({
  children,
  items,
  variant,
  size = "md",
  className = "",
  disabled = false,
  onItemClick,
}) {
  const [open, setOpen] = React.useState(false);

  const handleItemClick = (item, index) => {
    if (onItemClick) {
      onItemClick(item, index);
    }
    setOpen(false);
  };

  return (
    <Menu open={open} handler={setOpen} placement="bottom-start">
      <MenuHandler>
        <Button
          variant={variant}
          size={size}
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
              onClick={() => handleItemClick(item, index)}
              className="
                flex items-center gap-2 rounded-md px-3 py-2
                text-sm font-normal text-white focus:outline-none hover:bg-gray-900
                transition-colors duration-200 cursor-pointer
              ">
              {typeof item === "object" ? (
                <>
                  {item.icon && <span className="h-4 w-4">{item.icon}</span>}
                  <span>{item.label}</span>
                </>
              ) : (
                <span>{item}</span>
              )}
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
