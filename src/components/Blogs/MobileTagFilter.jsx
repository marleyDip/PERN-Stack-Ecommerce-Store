import { useState } from "react";
import { Filter, X } from "lucide-react";

export default function MobileTagFilter({
  tags = [],
  selectedTags = [],
  setSelectedTags,
  excludeTags = [],
  setExcludeTags,
  matchMode,
  setMatchMode,
  setCurrentPage,
}) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("tags"); // tags | exclude | mode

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

  const clearAllExclude = () => {
    setExcludeTags([]);
    setCurrentPage(1);
  };

  return (
    <div className="xl:hidden mb-6">
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white shadow-md"
      >
        <Filter className="w-4 h-4" />
        Filters
      </button>

      {/* Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end">
          <div className="w-full bg-white dark:bg-gray-900 rounded-t-2xl p-4 max-h-[80vh] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-lg">Filter Posts</h2>
              <button onClick={() => setOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-4">
              {["tags", "exclude", "mode"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                    activeTab === tab
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-200 dark:bg-gray-800"
                  }`}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>

            {/* TAGS */}
            {activeTab === "tags" && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-2 rounded-full text-sm border ${
                      selectedTags.includes(tag)
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "border-gray-300"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}

            {/* EXCLUDE */}
            {activeTab === "exclude" && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleExclude(tag)}
                    className={`px-3 py-2 rounded-full text-sm border ${
                      excludeTags.includes(tag)
                        ? "bg-red-500 text-white border-red-500"
                        : "border-gray-300"
                    }`}
                  >
                    {tag}
                  </button>
                ))}

                {excludeTags.length > 0 && (
                  <button
                    onClick={clearAllExclude}
                    className="px-3 py-2 text-sm bg-gray-200 dark:bg-gray-800 rounded-lg"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}

            {/* MATCH MODE */}
            {activeTab === "mode" && (
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setMatchMode("any")}
                  className={`p-3 rounded-lg border ${
                    matchMode === "any"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 dark:bg-gray-800"
                  }`}
                >
                  Match ANY
                </button>

                <button
                  onClick={() => setMatchMode("all")}
                  className={`p-3 rounded-lg border ${
                    matchMode === "all"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 dark:bg-gray-800"
                  }`}
                >
                  Match ALL
                </button>
              </div>
            )}

            {/* Footer */}
            <button
              onClick={() => setOpen(false)}
              className="w-full mt-5 py-2 bg-black text-white rounded-xl"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
