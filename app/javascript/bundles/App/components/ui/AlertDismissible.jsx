import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Alert, IconButton } from "@material-tailwind/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { removeNotification } from "../../store/slices/uiSlice";

export function AlertDismissible({ message, duration = 3000, notification }) {
  const dispatch = useDispatch();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration && notification?.id) {
      const timer = setTimeout(() => {
        setIsVisible(false);

        setTimeout(() => {
          dispatch(removeNotification(notification.id));
        }, 300);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [dispatch, duration, notification]);

  const handleDismiss = () => {
    if (notification?.id) {
      setIsVisible(false);

      setTimeout(() => {
        dispatch(removeNotification(notification.id));
      }, 300);
    }
  };

  return (
    <Alert
      className={`max-w-sm relative !flex !items-center !justify-between gap-5 transition-all bg-gray-900 ${
        isVisible
          ? "opacity-100 translate-x-0 scale-100"
          : "opacity-0 translate-x-full scale-95"
      }`}
      action={
        <IconButton
          variant="text"
          className="!p-1 !w-6 !h-6 !flex !items-center !justify-center hover:bg-gray-800"
          onClick={handleDismiss}>
          <XMarkIcon className="h-4 w-4" />
        </IconButton>
      }>
      {message}
    </Alert>
  );
}
