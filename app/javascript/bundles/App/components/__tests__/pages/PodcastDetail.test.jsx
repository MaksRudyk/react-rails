import { screen, waitFor, fireEvent, act } from "@testing-library/react";
import { PodcastDetail } from "../../pages/PodcastDetail";
import { renderWithProviders } from "../shared_context/renderWithProviders";
import axios from "axios";

const mockAxios = axios;

describe("PodcastDetail Component", () => {
  const localStorageMock = window.localStorage;

  beforeEach(() => {
    mockAxios.get.mockResolvedValue({
      data: {
        id: 1,
        title: "Test Podcast",
        description: "This is a test podcast description.",
        audio_file_url: "http://example.com/audio.mp3",
        user: {
          id: 1,
          name: "Test User",
          email: "testuser@example.com",
        },
      },
    });
  });

  it("renders correctly", async () => {
    await renderWithProviders(<PodcastDetail />);

    await waitFor(() => {
      expect(screen.getByText("Test Podcast")).toBeInTheDocument();
    });

    expect(
      screen.getByText("This is a test podcast description.")
    ).toBeInTheDocument();
    expect(screen.getByText("Test User")).toBeInTheDocument();
  });

  it("calls playAudio when Play button is clicked", async () => {
    await renderWithProviders(<PodcastDetail />);

    const playButton = screen.getByRole("button", { name: /play/i });

    await act(async () => {
      fireEvent.click(playButton);
    });

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      "currentPodcastAudio",
      "http://example.com/audio.mp3"
    );
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      "currentPodcast",
      JSON.stringify({
        id: 1,
        title: "Test Podcast",
        description: "This is a test podcast description.",
        audio_file_url: "http://example.com/audio.mp3",
        user: {
          id: 1,
          name: "Test User",
          email: "testuser@example.com",
        },
      })
    );
  });
});
