import { screen } from "@testing-library/react";
import { Dashboard } from "../../pages/Dashboard";
import { renderWithRouter } from "../shared_context/renderWithRouter";

describe("Dashboard Component", () => {
  it("renders correctly", () => {
    renderWithRouter(<Dashboard />);

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText(/Welcome to your dashboard/)).toBeInTheDocument();
  });
});
