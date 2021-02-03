import { render, screen } from "@testing-library/react";
import App from "./mini-ecommerce";

test("renders learn react link", () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
