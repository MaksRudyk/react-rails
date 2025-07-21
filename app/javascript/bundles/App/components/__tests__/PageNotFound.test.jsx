import React from "react";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { PageNotFound } from "../PageNotFound";
import { renderWithRouter } from "./shared_context/renderWithRouter";

describe("PageNotFound Component", () => {
  it("renders correctly", () => {
    renderWithRouter(<PageNotFound />);

    expect(screen.getByText("Page Not Found")).toBeInTheDocument();
  });

  it("includes a link to the home page", () => {
    renderWithRouter(<PageNotFound />);

    const link = screen.getByRole("link", { name: /home/i });

    expect(link).toHaveAttribute("href", "/");
  });
});
