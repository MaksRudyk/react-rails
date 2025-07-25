import { screen } from "@testing-library/react";
import { Hero } from "../../pages/Hero";
import { renderWithProviders } from "../shared_context/renderWithProviders";

describe("Hero Component", () => {
  it("renders correctly", async () => {
    await renderWithProviders(<Hero />);

    expect(screen.getByText("Oasis-dot")).toBeInTheDocument();
  });
});
