import { screen } from "@testing-library/react";
import { AudioPlayerComponent } from "../AudioPlayerComponent";
import { renderWithProviders } from "./shared_context/renderWithProviders";

describe("AudioPlayerComponent", () => {
  const localStorageMock = window.localStorage;

  it("renders nothing when no audio is playing", async () => {
    localStorageMock.getItem.mockImplementation((key) => {
      if (key === "currentPodcastAudio") return null;
      if (key === "currentPodcast") return null;

      return null;
    });

    const { container } = await renderWithProviders(<AudioPlayerComponent />);

    expect(container.firstChild).toBeNull();
  });

  it("renders audio player when audio is available", async () => {
    const mockPodcast = {
      id: 1,
      title: "Test Podcast",
      user: { name: "Test User" },
    };

    localStorageMock.getItem.mockImplementation((key) => {
      if (key === "currentPodcastAudio") return "http://example.com/audio.mp3";
      if (key === "currentPodcast") return JSON.stringify(mockPodcast);

      return null;
    });

    await renderWithProviders(<AudioPlayerComponent />);

    expect(screen.getByText("Mock Audio Player")).toBeInTheDocument();
  });

  it("displays podcast information when podcast data is available", async () => {
    const mockPodcast = {
      id: 1,
      title: "Amazing Podcast Episode",
      user: { name: "John Doe" },
    };

    localStorageMock.getItem.mockImplementation((key) => {
      if (key === "currentPodcastAudio") return "http://example.com/audio.mp3";
      if (key === "currentPodcast") return JSON.stringify(mockPodcast);

      return null;
    });

    await renderWithProviders(<AudioPlayerComponent />);

    expect(screen.getByText("Amazing Podcast Episode")).toBeInTheDocument();
    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });
});
