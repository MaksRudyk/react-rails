import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { PodcastForm } from "../../podcasts/PodcastForm";
import { renderWithProviders } from "../shared_context/renderWithProviders";
import axios from "axios";

const mockAxios = axios;

describe("PodcastForm Component", () => {
  it("renders correctly", async () => {
    await renderWithProviders(<PodcastForm />);

    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Description")).toBeInTheDocument();
    expect(screen.getByText("Audio File (Required)")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /create podcast/i })
    ).toBeInTheDocument();
  });

  describe("validation", () => {
    it("shows validation errors for empty required fields", async () => {
      await renderWithProviders(<PodcastForm />);

      const submitButton = screen.getByRole("button", {
        name: /create podcast/i,
      });

      await act(async () => {
        fireEvent.click(submitButton);
      });

      expect(screen.getByText("Title is required")).toBeInTheDocument();
      expect(screen.getByText("Description is required")).toBeInTheDocument();
      expect(screen.getByText("Audio file is required")).toBeInTheDocument();
    });

    it("shows validation error for title too short", async () => {
      await renderWithProviders(<PodcastForm />);

      const titleInput = screen.getByPlaceholderText("Enter podcast title");
      const submitButton = screen.getByRole("button", {
        name: /create podcast/i,
      });

      await act(async () => {
        fireEvent.change(titleInput, { target: { value: "ab" } });
        fireEvent.click(submitButton);
      });

      expect(
        screen.getByText("Title must be at least 3 characters")
      ).toBeInTheDocument();
    });

    it("shows validation error for description too short", async () => {
      await renderWithProviders(<PodcastForm />);

      const descriptionInput = screen.getByPlaceholderText(
        "Enter podcast description"
      );

      const submitButton = screen.getByRole("button", {
        name: /create podcast/i,
      });

      await act(async () => {
        fireEvent.change(descriptionInput, { target: { value: "short" } });
        fireEvent.click(submitButton);
      });

      expect(
        screen.getByText("Description must be at least 10 characters")
      ).toBeInTheDocument();
    });

    it("shows validation error for file size too large", async () => {
      await renderWithProviders(<PodcastForm />);

      const fileInput = screen.getByLabelText("Audio File (Required)");
      const submitButton = screen.getByRole("button", {
        name: /create podcast/i,
      });

      const largeFile = new File([""], "large-audio.mp3", {
        type: "audio/mp3",
      });

      Object.defineProperty(largeFile, "size", {
        value: 101 * 1024 * 1024,
        writable: false,
      });

      await act(async () => {
        fireEvent.change(fileInput, { target: { files: [largeFile] } });
        fireEvent.click(submitButton);
      });

      expect(screen.getByText("File size is too large")).toBeInTheDocument();
    });

    it("shows validation error for non-audio file", async () => {
      await renderWithProviders(<PodcastForm />);

      const fileInput = screen.getByLabelText("Audio File (Required)");
      const submitButton = screen.getByRole("button", {
        name: /create podcast/i,
      });

      const textFile = new File(["content"], "document.txt", {
        type: "text/plain",
      });

      await act(async () => {
        fireEvent.change(fileInput, { target: { files: [textFile] } });
        fireEvent.click(submitButton);
      });

      expect(
        screen.getByText("Only audio files are allowed")
      ).toBeInTheDocument();
    });

    it("don't show errors when valid inputs provided", async () => {
      await renderWithProviders(<PodcastForm />);

      const titleInput = screen.getByPlaceholderText("Enter podcast title");
      const descriptionInput = screen.getByPlaceholderText(
        "Enter podcast description"
      );
      const fileInput = screen.getByLabelText("Audio File (Required)");
      const submitButton = screen.getByRole("button", {
        name: /create podcast/i,
      });

      const validFile = new File(["content"], "audio.mp3", {
        type: "audio/mp3",
      });

      await act(async () => {
        fireEvent.change(titleInput, { target: { value: "Valid Title" } });
        fireEvent.change(descriptionInput, {
          target: { value: "Valid description with more than 10 characters." },
        });
        fireEvent.change(fileInput, { target: { files: [validFile] } });
        fireEvent.click(submitButton);
      });

      expect(screen.queryByText("Title is required")).not.toBeInTheDocument();
      expect(
        screen.queryByText("Description is required")
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText("Audio file is required")
      ).not.toBeInTheDocument();
    });

    it("handles empty file validation correctly", async () => {
      await renderWithProviders(<PodcastForm />);

      const titleInput = screen.getByPlaceholderText("Enter podcast title");
      const descriptionInput = screen.getByPlaceholderText(
        "Enter podcast description"
      );
      const submitButton = screen.getByRole("button", {
        name: /create podcast/i,
      });

      await act(async () => {
        fireEvent.change(titleInput, { target: { value: "Valid Title" } });
        fireEvent.change(descriptionInput, {
          target: { value: "Valid description with more than 10 characters." },
        });
        fireEvent.click(submitButton);
      });

      expect(screen.getByText("Audio file is required")).toBeInTheDocument();
      expect(
        screen.queryByText("File size is too large")
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText("Only audio files are allowed")
      ).not.toBeInTheDocument();
    });
  });

  describe("form submission", () => {
    it("gets error from backend", async () => {
      const errorResponse = {
        response: {
          data: { message: "Failed to create podcast" },
        },
        message: "Failed to create podcast",
      };

      mockAxios.post.mockRejectedValue(errorResponse);

      await renderWithProviders(<PodcastForm />);

      const titleInput = screen.getByPlaceholderText("Enter podcast title");
      const descriptionInput = screen.getByPlaceholderText(
        "Enter podcast description"
      );
      const fileInput = screen.getByLabelText("Audio File (Required)");
      const submitButton = screen.getByRole("button", {
        name: /create podcast/i,
      });

      const validFile = new File(["content"], "audio.mp3", {
        type: "audio/mp3",
      });

      await act(async () => {
        fireEvent.change(titleInput, { target: { value: "Valid Title" } });
        fireEvent.change(descriptionInput, {
          target: { value: "Valid description with more than 10 characters." },
        });
        fireEvent.change(fileInput, { target: { files: [validFile] } });
        fireEvent.click(submitButton);
      });

      expect(screen.getByText("Failed to create podcast")).toBeInTheDocument();
    });
  });
});
