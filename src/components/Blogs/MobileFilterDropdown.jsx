import { useState } from "react";
import { ChevronDown, X } from "lucide-react";

export default function MobileFilterDropdown({
  tags = [],
  selectedTags,
  setSelectedTags,
  excludeTags,
  setExcludeTags,
  matchMode,
  setMatchMode,
  setCurrentPage,
}) {
  const [open, setOpen] = useState(false);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
    setCurrentPage(1);
  };

  const toggleExclude = (tag) => {
    setExcludeTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
    setCurrentPage(1);
  };

  return (
    <div className="xl:hidden relative w-full mb-5">
      {/* Dropdown Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 rounded-xl border bg-white dark:bg-gray-900 shadow-sm"
      >
        <span className="font-medium">Filters</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown Panel */}
      {open && (
        <div className="absolute z-50 mt-2 w-full rounded-xl border bg-white dark:bg-gray-900 shadow-lg p-4 space-y-5">
          {/* CLOSE */}
          <div className="flex justify-end">
            <button onClick={() => setOpen(false)}>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* TAGS */}
          <div>
            <p className="text-sm font-semibold mb-2">Tags</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 rounded-full text-xs border ${
                    selectedTags.includes(tag)
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "border-gray-300"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* EXCLUDE */}
          <div>
            <p className="text-sm font-semibold mb-2">Exclude</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleExclude(tag)}
                  className={`px-3 py-1 rounded-full text-xs border ${
                    excludeTags.includes(tag)
                      ? "bg-red-500 text-white border-red-500"
                      : "border-gray-300"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* MATCH MODE */}
          <div>
            <p className="text-sm font-semibold mb-2">Match Mode</p>
            <div className="flex gap-2">
              <button
                onClick={() => setMatchMode("any")}
                className={`px-3 py-2 text-xs rounded-lg border ${
                  matchMode === "any"
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800"
                }`}
              >
                ANY
              </button>

              <button
                onClick={() => setMatchMode("all")}
                className={`px-3 py-2 text-xs rounded-lg border ${
                  matchMode === "all"
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800"
                }`}
              >
                ALL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
