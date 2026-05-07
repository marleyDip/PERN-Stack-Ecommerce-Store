import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // ================
  // Pagination Logic
  // ================
  /* const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const showLeft = currentPage <= 3;
    const showRight = currentPage >= totalPages - 2;

    pages.push(1);

    if (!showLeft) pages.push("...");

    const start = showLeft ? 2 : showRight ? totalPages - 3 : currentPage - 1;
    const end = showLeft ? 4 : showRight ? totalPages - 1 : currentPage + 1;

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (!showRight) pages.push("...");

    pages.push(totalPages);

    return pages;
  }; */

  // ================
  // Pagination Logic
  // ================
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5; // 1...2,3,4...5 1st page...middle three pages....last pages

    // 1,2,3,4,5 <= 5 = 1, 2, 3, 4, 5
    // i = 1; 1<= 5; [1] - [1,2] - [1,2,3] - [1,2,3,4] - [1,2,3,4,5]
    // pages = [1,2,3,4,5]
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // When locate in first three pages
      // 1,2,3,4,5,6,7,8 => 1,2,3 <= 3
      // i = 1; 1,2,3,4 <= 4; i++
      // iteration - [1] - [1,2] -[1,2,3] - [1,2,3,4]
      // pages = [1,2,3,4,'...',8]
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } //when locate in last three pages
      // 1,2,3,4,5,6,7,8 => 6,7,8 >= 6
      // i = 5; 5,6,7,8 <= 8; i++
      // iteration - [1,'...',5] - [1,'...',5,6] -[1,'...',5,6,7] - [1,'...',5,6,7,8]
      // pages = [1,'...',5,6,7,8]
      else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } // when locate in middle pages
      // current page = 4... i = 3; 3,4,5 <= 5; i++
      // current page = 5... i = 4; 4,5,6 <= 6; i++
      // iteration - [1,'...',3] - [1,'...',3,4] - [1,'...',3,4,5]
      // pages = [1,'...',3,4,5,'...',8]
      else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {/* First Page */}
        <button
          aria-label="First page"
          title={currentPage !== 1 ? "First page" : undefined}
          disabled={currentPage === 1}
          onClick={() => onPageChange(1)}
          className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronsLeft className="w-5 h-5" />
        </button>

        {/* Previous Page */}
        <button
          aria-label="Previous page"
          title={
            currentPage > 1 ? `Previous page ${currentPage - 1}` : undefined
          }
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Page Numbers */}
        {getPageNumbers().map((page, index) => {
          return (
            <button
              key={index}
              disabled={page === "..."}
              onClick={() => typeof page === "number" && onPageChange(page)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                page === currentPage
                  ? "gradient-primary text-primary-foreground"
                  : page === "..."
                    ? "cursor-default text-muted-foreground"
                    : "glass-card hover:glow-on-hover text-foreground hover:text-primary"
              }`}
            >
              {page}
            </button>
          );
        })}

        {/* Next Page */}
        <button
          aria-label="Next page"
          title={
            currentPage < totalPages
              ? `Next page ${currentPage + 1}`
              : undefined
          }
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Last Page */}
        <button
          aria-label="Last page"
          title={currentPage === totalPages ? undefined : "Last Page"}
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(totalPages)}
          className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronsRight className="w-5 h-5" />
        </button>
      </div>
    </>
  );
};

export default Pagination;

// ================
// Pagination Logic
// ================

/* const getPageNumbers = () => {
  if (totalPages <= 5)
    return [...Array(totalPages)].map((_, i) => i + 1);

  const pages = [1];
  const range = [currentPage - 1, currentPage, currentPage + 1]
    .filter(p => p > 1 && p < totalPages);

  if (currentPage > 3) pages.push("...");
  pages.push(...range);
  if (currentPage < totalPages - 2) pages.push("...");
  pages.push(totalPages);

  return pages;
};
    = Ultra-Short Version (for pros)
*/

/* const getPageNumbers = () => {
  const pages = [];
  const maxVisible = 5;

  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const showLeftDots = currentPage > 3;
  const showRightDots = currentPage < totalPages - 2;

  pages.push(1);

  if (showLeftDots) pages.push("...");

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (showRightDots) pages.push("...");

  pages.push(totalPages);

  return pages;
}; */

/* const range = (start, end) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

const getPageNumbers = () => {
  if (totalPages <= 5) return range(1, totalPages);

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push("...");
  pages.push(...range(start, end));
  if (end < totalPages - 1) pages.push("...");

  pages.push(totalPages);
  return pages;
};
  => Even Shorter (Ultra-clean version)
*/

/* const range = (start, end) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);
What this function does
👉 It creates an array of numbers from start to end

Step-by-step explanation
1️⃣ end - start + 1
This decides how many numbers we need.

Example: range(2, 5)
Calculation:
end - start + 1
5 - 2 + 1 = 4
So we need 4 numbers → [2, 3, 4, 5]

2️⃣ Array.from({ length: 4 })
Creates an empty array with 4 slots: [ , , , ]

3️⃣ (_, i) => start + i
This fills the array:
i (index)	start + i	  value
0	     2 + 0	        2
1	     2 + 1	        3
2	     2 + 2	        4
3	     2 + 3	        5

Final result
range(2, 5) → [2, 3, 4, 5]
V
ery simple mental model 🧠
“Create X boxes, then fill them starting from start and keep adding 1.”

Same thing written in beginner-friendly way
const range = (start, end) => {
  const arr = [];
  for (let i = start; i <= end; i++) {
    arr.push(i);
  }
  return arr;
};

✔ Easier to read
✔ Same result
✔ Same performance for pagination

One-line memory trick
length → how many numbers
i → step counter
start + i → actual value */
