import React from "react";
import {
  screen,
  act,
  waitFor,
  fireEvent,
  within,
} from "@testing-library/react";
import { renderWithProviders } from "./shared_context/renderWithProviders";
import { Navbar } from "../Navbar";
import axios from "axios";

const mockAxios = axios;

describe("Navbar component", () => {
  describe("when user is not signed in", () => {
    beforeEach(() => {
      mockAxios.get.mockResolvedValue({
        data: {
          authenticated: false,
          user: null,
        },
      });
    });

    it("renders correctly", async () => {
      await renderWithProviders(<Navbar />);

      await waitFor(() => {
        expect(screen.getByRole("navigation")).toBeInTheDocument();
      });
    });

    it("shows login/signup links", async () => {
      await renderWithProviders(<Navbar />, false);

      await waitFor(() => {
        expect(screen.getByText("Login")).toBeInTheDocument();
        expect(screen.getByText("Signup")).toBeInTheDocument();
      });
    });

    it("opens mobile menu when hamburger icon is clicked", async () => {
      await renderWithProviders(<Navbar />, false);

      const mobileMenuButton = screen.getByRole("button");

      await act(async () => {
        fireEvent.click(mobileMenuButton);
      });

      expect(document.getElementById("mobile-menu")).toHaveClass(
        "mobile-menu open"
      );
    });

    it("closes mobile menu when a nav link is clicked", async () => {
      await renderWithProviders(<Navbar />, false);

      const mobileMenuButton = screen.getByRole("button");

      await act(async () => {
        fireEvent.click(mobileMenuButton);
      });

      const mobileMenu = document.getElementById("mobile-menu");

      const podcastsLink = within(mobileMenu).getByText("Podcasts");

      await act(async () => {
        fireEvent.click(podcastsLink);
      });

      expect(document.getElementById("mobile-menu")).not.toBeInTheDocument();
    });
  });

  describe("when user is signed in", () => {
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

    it("shows user dropdown", async () => {
      await renderWithProviders(<Navbar />, true);

      expect(screen.queryByText("Login")).not.toBeInTheDocument();
      expect(screen.queryByText("Signup")).not.toBeInTheDocument();
    });

    it("shows Profile and Settings options in dropdown", async () => {
      await renderWithProviders(<Navbar />, true);

      const userAvatar = screen.getByAltText("");

      await act(async () => {
        fireEvent.click(userAvatar);
      });

      expect(screen.getByText("Profile")).toBeInTheDocument();
      expect(screen.getByText("Settings")).toBeInTheDocument();
      expect(screen.getByText("Logout")).toBeInTheDocument();
    });

    it("navigates to profile when Profile is clicked from dropdown", async () => {
      await renderWithProviders(<Navbar />, true);

      const userAvatar = screen.getByAltText("");

      await act(async () => {
        fireEvent.click(userAvatar);
      });

      const profileButton = screen.getByText("Profile");

      await act(async () => {
        fireEvent.click(profileButton);
      });

      expect(mockNavigate).toHaveBeenCalledWith("/profile");
    });

    it("navigates to settings when Settings is clicked from dropdown", async () => {
      await renderWithProviders(<Navbar />, true);

      const userAvatar = screen.getByAltText("");

      await act(async () => {
        fireEvent.click(userAvatar);
      });

      const settingsButton = screen.getByText("Settings");

      await act(async () => {
        fireEvent.click(settingsButton);
      });

      expect(mockNavigate).toHaveBeenCalledWith("/settings");
    });

    it("calls logout and navigates when Logout is clicked from dropdown", async () => {
      mockAxios.delete = jest.fn().mockResolvedValue({
        data: { success: true },
      });

      await renderWithProviders(<Navbar />, true);

      const userAvatar = screen.getByAltText("");

      await act(async () => {
        fireEvent.click(userAvatar);
      });

      const logoutButton = screen.getByText("Logout");
      await act(async () => {
        fireEvent.click(logoutButton);
      });

      expect(mockAxios.delete).toHaveBeenCalledWith("/api/logout", {
        withCredentials: true,
      });

      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });
  });
});
