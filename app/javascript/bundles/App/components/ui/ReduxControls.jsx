import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Button } from "@material-tailwind/react";
import {
  setTheme,
  selectTheme,
  addNotification,
} from "../../store/slices/uiSlice";

export const ReduxControls = () => {
  const dispatch = useDispatch();

  const theme = useSelector(selectTheme);

  const handleThemeToggle = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    dispatch(setTheme(newTheme));
    dispatch(
      addNotification({
        type: "success",
        message: `Switched to ${newTheme} theme`,
        duration: 2000,
      })
    );
  };

  return (
    <div className="mt-8 p-6 bg-gray-800 rounded-lg max-w-md mx-auto">
      <h3 className="text-white text-lg font-semibold mb-4">
        Redux Demo Controls
      </h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-300">Theme:</span>
          <Button
            size="sm"
            variant={theme === "dark" ? "filled" : "outlined"}
            onClick={handleThemeToggle}>
            {theme}
          </Button>
        </div>
      </div>
    </div>
  );
};
