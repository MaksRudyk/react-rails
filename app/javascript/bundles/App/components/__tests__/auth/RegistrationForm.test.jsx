import { act, fireEvent, screen } from "@testing-library/react";
import { RegistrationForm } from "../../auth/RegistrationForm";
import { renderWithProviders } from "../shared_context/renderWithProviders";
import axios from "axios";

const mockAxios = axios;

describe("RegistrationForm Component", () => {
  it("renders correctly", async () => {
    await renderWithProviders(<RegistrationForm />);

    expect(screen.getByText("Create your account")).toBeInTheDocument();
    expect(
      screen.getByText("Already have an account? Sign in")
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Full Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirm Password")).toBeInTheDocument();
    expect(screen.getByText("Create account")).toBeInTheDocument();
  });

  describe("when user is logged in", () => {
    beforeEach(() => {
      mockAxios.get.mockResolvedValue({
        data: {
          authenticated: true,
          user: {
            id: 1,
            email: "test@example.com",
            name: "Test User",
          },
        },
      });
    });

    it("navigates to root page when already logged in", async () => {
      await renderWithProviders(<RegistrationForm />);

      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  describe("with successful registration", () => {
    beforeEach(() => {
      mockAxios.get.mockResolvedValue({
        data: {
          authenticated: false,
          user: null,
        },
      });

      mockAxios.post.mockResolvedValue({
        data: {
          status: {
            code: 200,
            message: "Signed up successfully.",
          },
          data: {
            user: {
              id: 1,
              email: "test@example.com",
              name: "Test User",
            },
          },
        },
      });
    });

    it("handles submit successfully", async () => {
      await renderWithProviders(<RegistrationForm />);

      const nameInput = screen.getByLabelText("Full Name");
      const emailInput = screen.getByLabelText("Email address");
      const passwordInput = screen.getByLabelText("Password");
      const passwordConfirmationInput =
        screen.getByLabelText("Confirm Password");
      const submitButton = screen.getByText("Create account");

      await act(async () => {
        fireEvent.change(nameInput, { target: { value: "Test User" } });
        fireEvent.change(emailInput, { target: { value: "test@example.com" } });
        fireEvent.change(passwordInput, { target: { value: "password123" } });
        fireEvent.change(passwordConfirmationInput, {
          target: { value: "password123" },
        });
        fireEvent.click(submitButton);
      });

      expect(mockAxios.post).toHaveBeenCalledWith(
        "/api/signup",
        {
          user: {
            name: "Test User",
            email: "test@example.com",
            password: "password123",
          },
        },
        { withCredentials: true }
      );
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  describe("with failed registration", () => {
    beforeEach(() => {
      mockAxios.get.mockResolvedValue({
        data: {
          authenticated: false,
          user: null,
        },
      });

      mockAxios.post.mockRejectedValue({
        response: {
          data: {
            status: {
              message: "Email has already been taken",
            },
          },
        },
      });
    });

    it("shows error message on failed registration", async () => {
      await renderWithProviders(<RegistrationForm />);

      const nameInput = screen.getByLabelText("Full Name");
      const emailInput = screen.getByLabelText("Email address");
      const passwordInput = screen.getByLabelText("Password");
      const passwordConfirmationInput =
        screen.getByLabelText("Confirm Password");
      const submitButton = screen.getByText("Create account");

      await act(async () => {
        fireEvent.change(nameInput, { target: { value: "Test User" } });
        fireEvent.change(emailInput, {
          target: { value: "existing@example.com" },
        });
        fireEvent.change(passwordInput, { target: { value: "password123" } });
        fireEvent.change(passwordConfirmationInput, {
          target: { value: "password123" },
        });
        fireEvent.click(submitButton);
      });

      expect(mockAxios.post).toHaveBeenCalledWith(
        "/api/signup",
        {
          user: {
            name: "Test User",
            email: "existing@example.com",
            password: "password123",
          },
        },
        { withCredentials: true }
      );
      expect(
        screen.getByText("Email has already been taken")
      ).toBeInTheDocument();
    });
  });
});
