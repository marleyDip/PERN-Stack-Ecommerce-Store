import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";

import { MemoryRouter } from "react-router-dom";

import BlogDetail from "../pages/BlogDetail";
import { axiosInstance } from "../lib/axios";
import userEvent from "@testing-library/user-event";

// =========
// Mock Data
// =========
const mockBlogResponse = (overrides = {}) => ({
  data: {
    currentBlog: {
      id: 1,
      title: "React Testing",
      excerpt: "Vitest Guide",
      content: "<p>Hello</p>",
      tags: ["react"],
      images: [],
      created_at: "2026-01-01",
      updated_at: "2026-01-02",
      ...overrides.currentBlog,
    },
    relatedBlogs: [],
    ...overrides,
  },
});

// ======================
// Helper render function
// ======================
const renderBlogDetail = () =>
  render(
    <MemoryRouter>
      <BlogDetail />
    </MemoryRouter>,
  );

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
  axiosInstance: {
    get: vi.fn(),
  },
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

    useParams: () => ({
      slug: "react-testing",
    }),

    useLocation: () => ({
      state: {
        from: "/blogs",
      },
    }),

    useNavigate: () => mockNavigate,
  };
});

// =====================
// CHILD COMPONENT MOCKS
// =====================
vi.mock("../components/Blogs/RelatedBlogs", () => ({
  default: ({ blogs }) => (
    <div data-testid="related-blogs">Related Blogs {blogs.length}</div>
  ),
}));

vi.mock("../components/Blogs/BlogTime", () => ({
  default: () => <div>Blog Time</div>,
}));

vi.mock("../components/AppHelmet", () => ({
  default: () => <div>Helmet</div>,
}));

describe("BlogDetail", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // ===== 1. Test loading state on initial render (important for async data fetch) =====
  it("shows loading state", async () => {
    axiosInstance.get.mockImplementation(
      () =>
        new Promise((resolve) => setTimeout(() => resolve({ data: {} }), 100)),
    );

    renderBlogDetail();

    // render(
    //   <MemoryRouter>
    //     <BlogDetail />
    //   </MemoryRouter>,
    // );

    expect(screen.getByText(/blog details/i)).toBeInTheDocument();
  });

  // ===== 2. Test successful data fetch and rendering =====
  it("renders fetched blog details", async () => {
    axiosInstance.get.mockResolvedValue({
      data: {
        currentBlog: {
          id: 1,
          title: "React Testing",
          excerpt: "Vitest Guide",
          content: "<p>Hello World</p>",
          tags: ["react", "testing"],
          images: [
            {
              url: "https://example.com/image.jpg",
            },
          ],
          created_at: "2026-01-01",
          updated_at: "2026-01-02",
        },

        relatedBlogs: [
          {
            id: 2,
            title: "Another Blog",
          },
        ],
      },
    });

    renderBlogDetail();

    // await waitFor(() => {
    //   expect(screen.getByText("React Testing")).toBeInTheDocument();
    // });

    expect(await screen.findByText("React Testing")).toBeInTheDocument();

    expect(screen.getByText("Vitest Guide")).toBeInTheDocument();

    expect(screen.getByText("Hello World")).toBeInTheDocument();

    expect(screen.getByTestId("related-blogs")).toBeInTheDocument();
  });

  // ==== 3. Test navigation back to blogs list (important for user flow) ====
  it("handles back navigation", async () => {
    axiosInstance.get.mockResolvedValue(mockBlogResponse());

    // axiosInstance.get.mockResolvedValue({
    //   data: {
    //     currentBlog: {
    //       id: 1,
    //       title: "React Testing",
    //       excerpt: "Vitest Guide",
    //       content: "<p>Hello</p>",
    //       tags: ["react"],
    //       images: [],
    //     },

    //     relatedBlogs: [],
    //   },
    // });

    renderBlogDetail();

    await waitFor(() => {
      expect(screen.getByText("React Testing")).toBeInTheDocument();
    });

    const blogsButton = screen.getByRole("button", {
      name: /blogs/i,
    });

    fireEvent.click(blogsButton);

    expect(mockNavigate).toHaveBeenCalledWith(
      expect.stringContaining("/blogs"),
    );

    // expect(mockNavigate).toHaveBeenCalled();
    // expect(mockNavigate).toHaveBeenCalledWith("/blogs");
  });

  // ===== 4. Test tag selection and navigation to filtered blogs (important for user engagement) =====
  it("toggles tag selection", async () => {
    axiosInstance.get.mockResolvedValue(mockBlogResponse());

    renderBlogDetail();

    // wait for UI to load
    const tagButton = await screen.findByTestId("tag-react");

    // click tag
    const user = userEvent.setup();
    await user.click(tagButton);

    // fireEvent.click(tagButton);

    // assert result (IMPORTANT: use exact text, not ambiguous "React")
    expect(screen.getByText(/view blogs with/i)).toBeInTheDocument();

    // optional stronger assertion:
    expect(tagButton).toBeInTheDocument();
  });
});
