import { screen } from "@testing-library/react";
import { Podcasts } from "../../pages/Podcasts";
import { renderWithProviders } from "../shared_context/renderWithProviders";
import axios from "axios";

const mockAxios = axios;

describe("Podcasts Component", () => {
  beforeEach(() => {
    mockAxios.get.mockResolvedValue({
      data: [],
    });
  });

  it("renders correctly", async () => {
    await renderWithProviders(<Podcasts />);

    expect(screen.getByText("Podcasts")).toBeInTheDocument();
  });
});
