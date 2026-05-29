import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le titre principal", () => {
  render(<App />);
  const titleElement = screen.getByText("Votre patrimoine,");
  expect(titleElement).toBeInTheDocument();
});
