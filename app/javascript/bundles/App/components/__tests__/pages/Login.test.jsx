import { screen } from "@testing-library/react";
import { Login } from "../../pages/Login";
import { renderWithProviders } from "../shared_context/renderWithProviders";

describe("Login Component", () => {
  it("renders correctly", async () => {
    await renderWithProviders(<Login />);

    expect(screen.getByText("Log in to your account")).toBeInTheDocument();
    expect(
      screen.getByText("Don't have an account? Sign up")
    ).toBeInTheDocument();
  });
});
