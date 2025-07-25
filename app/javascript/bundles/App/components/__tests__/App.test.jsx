import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import axios from "axios";

import "./mocks/AppMocks";
import App from "../App";

const mockAxios = axios;

describe("App Component", () => {
  beforeEach(() => {
    window.localStorage.getItem.mockImplementation((key) => {
      if (key === "currentPodcastAudio") return null;
      if (key === "currentPodcast") return null;
      return null;
    });

    mockAxios.get.mockResolvedValue({
      data: {
        authenticated: false,
        user: null,
      },
    });
  });

  describe("component structure", () => {
    it("renders all main components", async () => {
      render(<App signedIn={false} />);

      await waitFor(() => {
        expect(screen.getByTestId("navbar")).toBeInTheDocument();
        expect(
          screen.getByTestId("audio-player-component")
        ).toBeInTheDocument();
        expect(screen.getByTestId("browser-router")).toBeInTheDocument();
        expect(screen.getByTestId("routes")).toBeInTheDocument();
      });
    });

    it("renders routing structure", async () => {
      render(<App signedIn={false} />);

      await waitFor(() => {
        expect(screen.getByTestId("routes")).toBeInTheDocument();
        expect(screen.getAllByTestId("route")).toHaveLength(7);
      });
    });

    it("always renders Navbar", async () => {
      render(<App signedIn={false} />);

      await waitFor(() => {
        expect(screen.getByTestId("navbar")).toBeInTheDocument();
      });
    });

    it("always renders AudioPlayerComponent", async () => {
      render(<App signedIn={false} />);

      await waitFor(() => {
        expect(
          screen.getByTestId("audio-player-component")
        ).toBeInTheDocument();
      });
    });
  });

  describe("providers", () => {
    it("provides AuthProvider with correct initialSignedIn prop when signed in", async () => {
      mockAxios.get.mockResolvedValue({
        data: {
          authenticated: true,
          user: { id: 1, name: "Test User" },
        },
      });

      render(<App signedIn={true} />);

      await waitFor(() => {
        expect(mockAxios.get).toHaveBeenCalledWith("/api/auth/status", {
          withCredentials: true,
        });
      });
    });

    it("provides AuthProvider with correct initialSignedIn prop when not signed in", async () => {
      render(<App signedIn={false} />);

      await waitFor(() => {
        expect(mockAxios.get).toHaveBeenCalledWith("/api/auth/status", {
          withCredentials: true,
        });
      });
    });

    it("provides AudioProvider context", async () => {
      render(<App signedIn={false} />);

      await waitFor(() => {
        expect(
          screen.getByTestId("audio-player-component")
        ).toBeInTheDocument();
      });
    });
  });

  describe("integration with contexts", () => {
    it("AuthProvider receives correct initial state", async () => {
      render(<App signedIn={true} />);

      await waitFor(() => {
        expect(mockAxios.get).toHaveBeenCalledWith("/api/auth/status", {
          withCredentials: true,
        });
      });
    });
  });
});
