import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  it("renders primary sections", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /about/i, level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /skills/i, level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /expertise/i, level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /experience/i, level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /works/i, level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /hire me/i, level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View Diamond Girl case study" }))
      .toHaveAttribute("href", "/works/diamond-girl-pos");
    expect(screen.getByRole("link", { name: /view exergy intelligence.*case study/i }))
      .toHaveAttribute("href", "/works/exergy-intelligence");
  });

  it.each([
    ["/works/diamond-girl-pos", "Diamond Girl"],
    ["/works/exergy-intelligence/", "Exergy Intelligence (in progress)"],
  ])("renders the case study at %s", (path, title) => {
    window.history.replaceState(null, "", path);
    render(<App />);

    expect(screen.getByRole("heading", { name: title, level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "The approach" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to selected work" })).toHaveAttribute("href", "/#works");
  });

  it("provides a way back from an unknown project", () => {
    window.history.replaceState(null, "", "/works/unknown");
    render(<App />);

    expect(screen.getByRole("heading", { name: "Project not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to selected work" })).toHaveAttribute("href", "/#works");
  });
});
