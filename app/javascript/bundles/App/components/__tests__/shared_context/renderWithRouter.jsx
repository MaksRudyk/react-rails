import { render } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";

export const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};
