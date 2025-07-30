import React from "react";
import { AuthProvider } from "../../contexts/AuthContext";
import { BrowserRouter } from "react-router-dom";
import { render, act } from "@testing-library/react";
import { AudioProvider } from "../../contexts/AudioContext";
import { Provider } from "react-redux";
import store from "../../../store";

export const renderWithProviders = async (
  children,
  initialSignedIn = false
) => {
  let renderResult;

  await act(async () => {
    renderResult = render(
      <BrowserRouter>
        <Provider store={store}>
          <AuthProvider initialSignedIn={initialSignedIn}>
            <AudioProvider>{children}</AudioProvider>
          </AuthProvider>
        </Provider>
      </BrowserRouter>
    );
  });

  return renderResult;
};
