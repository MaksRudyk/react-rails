import { act, fireEvent, screen } from "@testing-library/react";
import { PodcastItem } from "../../podcasts/PodcastItem";
import { renderWithProviders } from "../shared_context/renderWithProviders";

const mockPodcast = {
  id: 1,
  title: "Test Podcast",
  description: "This is a test podcast description.",
  audio_file_url: "http://example.com/audio.mp3",
  user: {
    id: 1,
    name: "Test User",
    email: "testuser@example.com",
  },
};

describe("PodcastItem Component", () => {
  const localStorageMock = window.localStorage;

  it("renders correctly", async () => {
    await renderWithProviders(<PodcastItem podcast={mockPodcast} />);

    expect(screen.getByText("Test Podcast")).toBeInTheDocument();
  });

  it("calls playAudio when Play button is clicked", async () => {
    const localStorageMock = window.localStorage;

    await renderWithProviders(<PodcastItem podcast={mockPodcast} />);

    const playButton = screen.getByRole("button");

    await act(async () => {
      fireEvent.click(playButton);
    });

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      "currentPodcastAudio",
      "http://example.com/audio.mp3"
    );
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      "currentPodcast",
      JSON.stringify(mockPodcast)
    );
  });
});
