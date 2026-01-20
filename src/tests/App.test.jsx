import { render, screen } from "@testing-library/react";
import App from "../App";

describe("App component", () => {
  test("renders portfolio heading", () => {
    render(<App />);
    expect(screen.getByText(/portfolio/i)).toBeInTheDocument();
  });
});
