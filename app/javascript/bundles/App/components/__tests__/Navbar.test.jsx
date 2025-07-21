import React from "react";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../contexts/AuthContext";
import { Navbar } from "../Navbar";

// Mock axios to prevent API calls
const mockAxios = {
  get: jest.fn(),
  post: jest.fn(),
  delete: jest.fn(),
};

jest.mock("axios", () => mockAxios);

const renderWithProviders = (children, initialSignedIn = false) => {

  return render(
    <BrowserRouter>
      <AuthProvider initialSignedIn={initialSignedIn}>
        {children}
      </AuthProvider>
    </BrowserRouter>
  );
};

describe("Navbar component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    console.error.mockRestore();
  });

  it("renders correctly", () => {
    renderWithProviders(<Navbar />);

    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("shows login/signup links when user is not signed in", () => {
    renderWithProviders(<Navbar />, false);

    expect(screen.getByText("Login")).toBeInTheDocument();
    expect(screen.getByText("Signup")).toBeInTheDocument();
  });

  it("shows user dropdown when user is signed in", () => {
    renderWithProviders(<Navbar />, true);

    expect(screen.getByAltText("")).toBeInTheDocument();
  });
});
