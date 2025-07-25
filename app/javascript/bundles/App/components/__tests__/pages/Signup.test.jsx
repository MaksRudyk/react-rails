import { screen } from "@testing-library/react";
import { Signup } from "../../pages/Signup";
import { renderWithProviders } from "../shared_context/renderWithProviders";

describe("Signup Component", () => {
  it("renders correctly", async () => {
    await renderWithProviders(<Signup />);

    expect(screen.getByText("Create your account")).toBeInTheDocument();
    expect(
      screen.getByText("Already have an account? Sign in")
    ).toBeInTheDocument();
  });
});
