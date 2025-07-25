import { screen } from "@testing-library/react";
import { PodcastList } from "../../podcasts/PodcastList";
import { renderWithProviders } from "../shared_context/renderWithProviders";
import axios from "axios";

const mockAxios = axios;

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

describe("PodcastList Component", () => {
  describe("when there are podcasts", () => {
    beforeEach(() => {
      mockAxios.get.mockResolvedValue({
        data: [mockPodcast],
      });
    });

    it("renders correctly", async () => {
      await renderWithProviders(<PodcastList />);

      expect(screen.getByText("Test Podcast")).toBeInTheDocument();
    });
  });

  describe("when there are no podcasts", () => {
    beforeEach(() => {
      mockAxios.get.mockResolvedValue({
        data: [],
      });
    });

    it("shows no podcasts message", async () => {
      await renderWithProviders(<PodcastList />);

      expect(screen.getByText("No podcasts found")).toBeInTheDocument();
    });
  });

  describe("when error occurs", () => {
    beforeEach(() => {
      mockAxios.get.mockRejectedValue(new Error("Failed to load podcasts"));
    });

    it("shows error message", async () => {
      await renderWithProviders(<PodcastList />);

      expect(
        screen.getByText("Error: Failed to load podcasts")
      ).toBeInTheDocument();
    });
  });
});
