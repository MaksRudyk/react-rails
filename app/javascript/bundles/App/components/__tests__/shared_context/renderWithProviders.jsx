import React from "react";
import { AuthProvider } from "../../contexts/AuthContext";
import { BrowserRouter } from "react-router-dom";
import { render, act } from "@testing-library/react";
import { AudioProvider } from "../../contexts/AudioContext";

export const renderWithProviders = async (
  children,
  initialSignedIn = false
) => {
  let renderResult;

  await act(async () => {
    renderResult = render(
      <BrowserRouter>
        <AuthProvider initialSignedIn={initialSignedIn}>
          <AudioProvider>
            {children}
          </AudioProvider>
        </AuthProvider>
      </BrowserRouter>
    );
  });

  return renderResult;
};
