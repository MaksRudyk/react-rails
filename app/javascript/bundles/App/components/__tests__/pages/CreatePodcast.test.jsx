
import { screen } from "@testing-library/react";
import { CreatePodcast } from "../../pages/CreatePodcast";
import { renderWithProviders } from "../shared_context/renderWithProviders";

describe("CreatePodcast Component", () => {
  it("renders correctly", async () => {
    await renderWithProviders(<CreatePodcast />);

    expect(screen.getByText("Create a new podcast")).toBeInTheDocument();
  });
});
