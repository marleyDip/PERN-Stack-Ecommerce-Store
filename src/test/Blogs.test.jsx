import { describe, it, expect, vi, beforeEach } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Blogs from "../pages/Blogs";
import { axiosInstance } from "../lib/axios";
import userEvent from "@testing-library/user-event";

// ===================
// MOCK scrollIntoView (important for JSDOM)
// ===================
window.HTMLElement.prototype.scrollIntoView = vi.fn();

// ===========
// MOCK LOTTIE
// ===========
vi.mock("lottie-react", () => ({
  default: () => <div>Lottie Animation</div>,
}));

// ==========
// MOCK AXIOS
// ==========
vi.mock("../lib/axios", () => ({
  axiosInstance: { get: vi.fn() },
}));

// =============
// NAVIGATE MOCK
// =============
const mockNavigate = vi.fn();

// ============
// ROUTER MOCKS
// ============
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");

  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({ pathname: "/blogs", search: "" }),
  };
});

// ===============
// COMPONENT MOCKS
// ===============
vi.mock("../components/Blogs/BlogCard", () => ({
  default: ({ blog }) => <div data-testid="blog-card">{blog.title}</div>,
}));

vi.mock("../components/common/Pagination", () => ({
  default: ({ currentPage }) => (
    <div data-testid="pagination">Pagination {currentPage}</div>
  ),
}));

vi.mock("../components/common/MobileSelect", () => ({
  default: ({ placeholder }) => <div>{placeholder}</div>,
}));

vi.mock("../components/AppHelmet", () => ({
  default: () => <div>Helmet</div>,
}));

vi.mock("../utils/seo", () => ({
  buildSEO: vi.fn(() => ({ title: "Blogs SEO" })),
}));

// ================
// BLOGS PAGE TESTS
// ================
describe("Blogs Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // ========================
  // 1. MOCK SUCCESS RESPONSE
  // ========================
  const mockSuccessResponse = () => {
    axiosInstance.get.mockImplementation((url) => {
      if (url.includes("getAllTags")) {
        return Promise.resolve({
          data: { tags: ["react", "vitest", "testing"] },
        });
      }

      return Promise.resolve({
        data: {
          blogs: [
            { id: 1, title: "Vitest Blog" },
            { id: 2, title: "React Testing" },
          ],
          totalPages: 2,
        },
      });
    });
  };

  // ================
  // 2. LOADING STATE
  // ================
  it("shows loading state", async () => {
    axiosInstance.get.mockImplementation((url) => {
      if (url.includes("getAllTags")) {
        return Promise.resolve({ data: { tags: [] } }); // fixed
      }

      return new Promise((resolve) =>
        setTimeout(() => resolve({ data: { blogs: [], totalPages: 1 } }), 100),
      );
    });

    render(
      <MemoryRouter>
        <Blogs />
      </MemoryRouter>,
    );

    expect(screen.getByText(/loading blogs/i)).toBeInTheDocument();

    // wait for all pending state updates to finish before test exits
    await act(async () => {
      await new Promise((r) => setTimeout(r, 150));
    });
  });

  /* The loading test intentionally delays the API response with setTimeout. When the test ends, the pending promise resolves and updates state after the assertion — React warns about that.

  The await act(async () => ...) at the end lets the delayed promise resolve cleanly inside React's update cycle — warning gone, test still passes. */

  // ================
  // 3. FETCHED BLOGS
  // ================
  it("renders fetched blogs", async () => {
    mockSuccessResponse();

    render(
      <MemoryRouter>
        <Blogs />
      </MemoryRouter>,
    );

    expect(await screen.findByText("Vitest Blog")).toBeInTheDocument();
    expect(screen.getAllByTestId("blog-card")).toHaveLength(2);
  });

  // ==============
  // 4. EMPTY STATE
  // ==============
  it("shows empty state when no blogs found", async () => {
    axiosInstance.get.mockImplementation((url) => {
      if (url.includes("getAllTags")) {
        return Promise.resolve({ data: { tags: [] } });
      }

      return Promise.resolve({ data: { blogs: [], totalPages: 1 } });
    });

    render(
      <MemoryRouter>
        <Blogs />
      </MemoryRouter>,
    );

    expect(await screen.findByText(/no blogs found/i)).toBeInTheDocument();
  });

  // ==============
  // 5. TAG FILTERS
  // ==============
  it("renders tag filters", async () => {
    mockSuccessResponse();

    render(
      <MemoryRouter>
        <Blogs />
      </MemoryRouter>,
    );

    const reactButtons = await screen.findAllByRole("button", {
      name: /^react$/i,
    });

    expect(reactButtons[0]).toBeInTheDocument(); // first = include section
    expect(
      screen.getAllByRole("button", { name: /^vitest$/i })[0],
    ).toBeInTheDocument();
  });

  /* The error is clear — "react" button exists twice in the DOM: once in the include tags section and once in the exclude tags section. So findByRole fails because it finds multiple matches.

  Rule: When the same tag name appears in both include and exclude sections, always use findAllByRole and target by index — [0] for include, [1] for exclude. This way, we can avoid the ambiguity and ensure our test is targeting the correct element. */

  // =============
  // 6. TOGGLE TAG
  // =============
  it("toggles tag filter", async () => {
    mockSuccessResponse();

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Blogs />
      </MemoryRouter>,
    );

    // grab all, pick first (include section button)
    const reactButtons = await screen.findAllByRole("button", {
      name: /^react$/i,
    });
    await user.click(reactButtons[0]);

    expect(mockNavigate).toHaveBeenCalled();
  });

  // =============
  // 7. MATCH MODE
  // =============
  it("changes match mode", async () => {
    mockSuccessResponse();

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Blogs />
      </MemoryRouter>,
    );

    const matchAllButton = await screen.findByRole("button", {
      name: /match all/i,
    });
    await user.click(matchAllButton);

    expect(mockNavigate).toHaveBeenCalled();
  });

  // ================
  // 8. RESET FILTERS
  // ================
  it("resets filters when clicking all button", async () => {
    mockSuccessResponse();

    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Blogs />
      </MemoryRouter>,
    );

    const allButton = await screen.findByRole("button", { name: /^all$/i });
    await user.click(allButton);

    expect(mockNavigate).toHaveBeenCalled();
  });
});

/* After fireEvent.click, your component triggers async state updates (API calls, useState updates) that finish after the assertion. React warns that those updates happened outside act().

Fix — Replace fireEvent with userEvent and await
userEvent automatically wraps interactions in act().

Rule: Prefer userEvent over fireEvent for click interactions — it simulates real user behavior and handles act() automatically. Use fireEvent only for events userEvent doesn't support.
*/
