import { act, fireEvent, screen } from "@testing-library/react";
import { LoginForm } from "../../auth/LoginForm";
import { renderWithProviders } from "../shared_context/renderWithProviders";
import axios from "axios";

const mockAxios = axios;

describe("LoginForm Component", () => {
  it("renders correctly", async () => {
    await renderWithProviders(<LoginForm />);

    expect(screen.getByText("Log in to your account")).toBeInTheDocument();
    expect(
      screen.getByText("Don't have an account? Sign up")
    ).toBeInTheDocument();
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
      await renderWithProviders(<LoginForm />);

      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  describe("with right credentials", () => {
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
            message: "Logged in successfully.",
            data: {
              user: {
                id: 1,
                email: "test@example.com",
                name: "Test User",
              },
            },
          },
        },
      });
    });

    it("handle submit successfully", async () => {
      await renderWithProviders(<LoginForm />);

      const emailInput = screen.getByLabelText("Email address");
      const passwordInput = screen.getByLabelText("Password");
      const submitButton = screen.getByText("Sign in");

      await act(async () => {
        fireEvent.change(emailInput, { target: { value: "test@example.com" } });
        fireEvent.change(passwordInput, { target: { value: "password" } });
        fireEvent.click(submitButton);
      });

      expect(mockAxios.post).toHaveBeenCalledWith(
        "/api/login",
        {
          user: {
            email: "test@example.com",
            password: "password",
          },
        },
        { withCredentials: true }
      );
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });

  describe("with wrong credentials", () => {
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
              message: "Invalid email or password",
            },
          },
        },
      });
    });

    it("shows error message on failed login", async () => {
      await renderWithProviders(<LoginForm />);

      const emailInput = screen.getByLabelText("Email address");
      const passwordInput = screen.getByLabelText("Password");
      const submitButton = screen.getByText("Sign in");

      await act(async () => {
        fireEvent.change(emailInput, { target: { value: "test@example.com" } });
        fireEvent.change(passwordInput, { target: { value: "wrongpassword" } });
        fireEvent.click(submitButton);
      });

      expect(mockAxios.post).toHaveBeenCalledWith(
        "/api/login",
        {
          user: {
            email: "test@example.com",
            password: "wrongpassword",
          },
        },
        { withCredentials: true }
      );
      expect(
        screen.getByText("Invalid email or password")
      ).toBeInTheDocument();
    });
  });
});
