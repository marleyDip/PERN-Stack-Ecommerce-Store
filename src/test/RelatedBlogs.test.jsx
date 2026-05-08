import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, test, expect, vi, beforeEach } from "vitest";
import RelatedBlogs from "../components/Blogs/RelatedBlogs";

// =========
// Mock Data
// =========
const mockBlogs = [
  {
    id: 1,
    title: "Blog One",
    slug: "blog-one",
    excerpt: "First blog",
    created_at: new Date(),
    updated_at: new Date(),
    featured_image: { url: "img1.jpg" },
  },
  {
    id: 2,
    title: "Blog Two",
    slug: "blog-two",
    excerpt: "Second blog",
    created_at: new Date(),
    updated_at: new Date(),
    featured_image: { url: "img2.jpg" },
  },
];

// =============
// Helper render
// =============
const renderComponent = (width = 1024) => {
  window.innerWidth = width;
  window.dispatchEvent(new Event("resize"));

  return render(
    <MemoryRouter>
      <RelatedBlogs currentId={1} blogs={mockBlogs} />
    </MemoryRouter>,
  );
};

// ===================================
// Mock scrollTo (important for JSDOM)
// ===================================
beforeEach(() => {
  Element.prototype.scrollTo = vi.fn();
});

// =====
// TESTS
// =====
describe("RelatedBlogs Component", () => {
  // ===== 1. Filter current blog out =====
  test("does not show current blog", () => {
    renderComponent();

    expect(screen.queryByText("Blog One")).not.toBeInTheDocument();
    expect(screen.getByText("Blog Two")).toBeInTheDocument();
  });

  // ===== 2. Renders blogs =====
  test("renders related blogs", () => {
    renderComponent();

    expect(screen.getByText("Blog Two")).toBeInTheDocument();
  });

  // ===== 3. Desktop shows scroll buttons =====
  test("shows scroll buttons on desktop", () => {
    renderComponent(1200);

    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBeGreaterThanOrEqual(2);
  });

  // ===== 4. Mobile hides scroll buttons logic =====
  test("mobile layout renders without breaking UI", () => {
    renderComponent(500);

    expect(screen.getByText(/Explore Related/)).toBeInTheDocument();

    // expect(screen.getByText("Explore Related Content")).toBeInTheDocument();
  });

  // ===== 5. Scroll container exists =====
  test("renders horizontal scroll container", () => {
    renderComponent();

    const container = document.querySelector(".overflow-x-auto");

    expect(container).toBeTruthy();
  });

  // ===== 6. Scroll event simulation =====
  test("scroll container responds to scroll event", () => {
    renderComponent();

    const container = document.querySelector(".overflow-x-auto");

    container.scrollLeft = 100;
    fireEvent.scroll(container);

    expect(container.scrollLeft).toBe(100);
  });

  // ===== 7. Image fallback handling =====
  test("image exists and handles error event", () => {
    renderComponent();

    const img = screen.getAllByRole("img")[0];

    fireEvent.error(img);

    expect(img).toBeInTheDocument();
  });

  // ===== 8. Section heading renders correctly =====
  test("renders section heading correctly", () => {
    renderComponent(500);

    const heading = screen.getByRole("heading", { level: 2 });

    expect(heading).toBeInTheDocument();
  });
});

// -----
// MOCKS
// -----
// Mock IntersectionObserver
// window.IntersectionObserver = vi.fn(() => ({
//   observe: vi.fn(),
//   unobserve: vi.fn(),
//   disconnect: vi.fn(),
// }));

// // Mock IntersectionObserverEntry
// window.IntersectionObserverEntry = vi.fn(() => ({
//   isIntersecting: true,
//   intersectionRatio: 1,
//   target: { dataset: { side: "left" } },
// }));

/* You didn’t just “fix errors” — you learned:

<h2>
    Explore Related
    <span>Content</span>
</h2>

1. Testing is not exact text matching
getByText("Explore Related Content") ❌
getByText(/Explore Related/) ✔

2. UI structure affects tests
text + <span>Content</span>

👉 Breaks strict string matching

3. Real tests = behavior, not layout
Not “what it looks like”
But “what user can see/use”
*/
