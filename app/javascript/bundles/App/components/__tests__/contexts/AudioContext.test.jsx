import { renderHook, act } from "@testing-library/react";
import { AudioProvider, useAudio } from "../../contexts/AudioContext";

const localStorageMock = window.localStorage;

const createWrapper = () => {
  return ({ children }) => <AudioProvider>{children}</AudioProvider>;
};

describe("AudioContext", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorageMock.getItem.mockReturnValue(null);
  });

  describe("useAudio hook", () => {
    it("throws error when used outside AudioProvider", () => {
      expect(() => {
        renderHook(() => useAudio());
      }).toThrow("useAudio must be used within an AudioProvider");
    });

    it("returns context when used within AudioProvider", () => {
      const wrapper = createWrapper();
      const { result } = renderHook(() => useAudio(), { wrapper });

      expect(result.current).toHaveProperty("currentAudio");
      expect(result.current).toHaveProperty("currentPodcast");
      expect(result.current).toHaveProperty("playAudio");
      expect(result.current).toHaveProperty("clearAudio");
    });
  });

  describe("AudioProvider", () => {
    describe("initial state", () => {
      it("has correct initial state when no stored data", () => {
        localStorageMock.getItem.mockReturnValue(null);

        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        expect(result.current.currentAudio).toBeNull();
        expect(result.current.currentPodcast).toBeNull();
        expect(localStorageMock.getItem).toHaveBeenCalledWith(
          "currentPodcastAudio"
        );
        expect(localStorageMock.getItem).toHaveBeenCalledWith("currentPodcast");
      });

      it("restores audio from localStorage", () => {
        const storedAudio = "http://example.com/audio.mp3";
        localStorageMock.getItem.mockImplementation((key) => {
          if (key === "currentPodcastAudio") return storedAudio;
          if (key === "currentPodcast") return null;
          return null;
        });

        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        expect(result.current.currentAudio).toBe(storedAudio);
        expect(result.current.currentPodcast).toBeNull();
      });

      it("restores podcast from localStorage", () => {
        const storedPodcast = { id: 1, title: "Test Podcast" };
        const storedPodcastString = JSON.stringify(storedPodcast);

        localStorageMock.getItem.mockImplementation((key) => {
          if (key === "currentPodcastAudio") return null;
          if (key === "currentPodcast") return storedPodcastString;
          return null;
        });

        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        expect(result.current.currentAudio).toBeNull();
        expect(result.current.currentPodcast).toEqual(storedPodcast);
      });

      it("restores both audio and podcast from localStorage", () => {
        const storedAudio = "http://example.com/audio.mp3";
        const storedPodcast = { id: 1, title: "Test Podcast" };
        const storedPodcastString = JSON.stringify(storedPodcast);

        localStorageMock.getItem.mockImplementation((key) => {
          if (key === "currentPodcastAudio") return storedAudio;
          if (key === "currentPodcast") return storedPodcastString;
          return null;
        });

        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        expect(result.current.currentAudio).toBe(storedAudio);
        expect(result.current.currentPodcast).toEqual(storedPodcast);
      });

      it("handles invalid JSON in localStorage", () => {
        const consoleSpy = jest
          .spyOn(console, "error")
          .mockImplementation(() => {});

        localStorageMock.getItem.mockImplementation((key) => {
          if (key === "currentPodcastAudio") return null;
          if (key === "currentPodcast") return "invalid-json";
          return null;
        });

        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        expect(result.current.currentAudio).toBeNull();
        expect(result.current.currentPodcast).toBeNull();
        expect(consoleSpy).toHaveBeenCalledWith(
          "Error parsing stored podcast:",
          expect.any(Error)
        );
      });
    });

    describe("playAudio", () => {
      it("sets current audio and podcast", () => {
        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        const audioUrl = "http://example.com/audio.mp3";
        const podcast = { id: 1, title: "Test Podcast" };

        act(() => {
          result.current.playAudio(audioUrl, podcast);
        });

        expect(result.current.currentAudio).toBe(audioUrl);
        expect(result.current.currentPodcast).toEqual(podcast);
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          "currentPodcastAudio",
          audioUrl
        );
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          "currentPodcast",
          JSON.stringify(podcast)
        );
      });

      it("sets audio without podcast", () => {
        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        const audioUrl = "http://example.com/audio.mp3";

        act(() => {
          result.current.playAudio(audioUrl, null);
        });

        expect(result.current.currentAudio).toBe(audioUrl);
        expect(result.current.currentPodcast).toBeNull();
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          "currentPodcastAudio",
          audioUrl
        );
        expect(localStorageMock.setItem).not.toHaveBeenCalledWith(
          "currentPodcast",
          expect.anything()
        );
      });

      it("sets audio with undefined podcast", () => {
        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        const audioUrl = "http://example.com/audio.mp3";

        act(() => {
          result.current.playAudio(audioUrl);
        });

        expect(result.current.currentAudio).toBe(audioUrl);
        expect(result.current.currentPodcast).toBeUndefined();
        expect(localStorageMock.setItem).toHaveBeenCalledWith(
          "currentPodcastAudio",
          audioUrl
        );
        expect(localStorageMock.setItem).not.toHaveBeenCalledWith(
          "currentPodcast",
          expect.anything()
        );
      });

      it("overwrites previous audio and podcast", () => {
        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        const firstAudio = "http://example.com/audio1.mp3";
        const firstPodcast = { id: 1, title: "First Podcast" };
        const secondAudio = "http://example.com/audio2.mp3";
        const secondPodcast = { id: 2, title: "Second Podcast" };

        act(() => {
          result.current.playAudio(firstAudio, firstPodcast);
        });

        expect(result.current.currentAudio).toBe(firstAudio);
        expect(result.current.currentPodcast).toEqual(firstPodcast);

        act(() => {
          result.current.playAudio(secondAudio, secondPodcast);
        });

        expect(result.current.currentAudio).toBe(secondAudio);
        expect(result.current.currentPodcast).toEqual(secondPodcast);
      });
    });

    describe("clearAudio", () => {
      it("clears current audio and podcast", () => {
        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        // First set some audio
        const audioUrl = "http://example.com/audio.mp3";
        const podcast = { id: 1, title: "Test Podcast" };

        act(() => {
          result.current.playAudio(audioUrl, podcast);
        });

        expect(result.current.currentAudio).toBe(audioUrl);
        expect(result.current.currentPodcast).toEqual(podcast);

        // Then clear it
        act(() => {
          result.current.clearAudio();
        });

        expect(result.current.currentAudio).toBeNull();
        expect(result.current.currentPodcast).toBeNull();
        expect(localStorageMock.removeItem).toHaveBeenCalledWith(
          "currentPodcastAudio"
        );
        expect(localStorageMock.removeItem).toHaveBeenCalledWith(
          "currentPodcast"
        );
      });

      it("can clear when nothing is set", () => {
        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        expect(result.current.currentAudio).toBeNull();
        expect(result.current.currentPodcast).toBeNull();

        // Should not throw error
        act(() => {
          result.current.clearAudio();
        });

        expect(result.current.currentAudio).toBeNull();
        expect(result.current.currentPodcast).toBeNull();
        expect(localStorageMock.removeItem).toHaveBeenCalledWith(
          "currentPodcastAudio"
        );
        expect(localStorageMock.removeItem).toHaveBeenCalledWith(
          "currentPodcast"
        );
      });
    });

    describe("integration scenarios", () => {
      it("handles complete audio playback cycle", () => {
        const wrapper = createWrapper();
        const { result } = renderHook(() => useAudio(), { wrapper });

        const audioUrl = "http://example.com/audio.mp3";
        const podcast = { id: 1, title: "Test Podcast", duration: "10:30" };

        expect(result.current.currentAudio).toBeNull();
        expect(result.current.currentPodcast).toBeNull();

        act(() => {
          result.current.playAudio(audioUrl, podcast);
        });

        expect(result.current.currentAudio).toBe(audioUrl);
        expect(result.current.currentPodcast).toEqual(podcast);

        const newAudioUrl = "http://example.com/audio2.mp3";
        const newPodcast = { id: 2, title: "New Podcast" };

        act(() => {
          result.current.playAudio(newAudioUrl, newPodcast);
        });

        expect(result.current.currentAudio).toBe(newAudioUrl);
        expect(result.current.currentPodcast).toEqual(newPodcast);

        // Clear everything
        act(() => {
          result.current.clearAudio();
        });

        expect(result.current.currentAudio).toBeNull();
        expect(result.current.currentPodcast).toBeNull();
      });
    });
  });
});
