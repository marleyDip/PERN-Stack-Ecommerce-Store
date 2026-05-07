import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

const MobileSelect = ({
  options = [],
  selected = [],
  onChange,
  placeholder = "Select",
  multiple = false,
  labelKey,
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const getValue = (option) =>
    typeof option === "object" ? option[labelKey] : option;

  const getLabel = (option) => {
    const val = getValue(option);
    if (val === "any") return "Match Any";
    if (val === "all") return "Match All";
    return val;
  };

  const isSelected = (option) => {
    const value = getValue(option);
    return selected.some((s) => getValue(s) === value);
  };

  // simple outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // close on xl
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSelect = (option) => {
    if (multiple) {
      const value = getValue(option);

      const exists = selected.some((s) => getValue(s) === value);

      const updated = exists
        ? selected.filter((s) => getValue(s) !== value)
        : [...selected, option];

      onChange(updated);
    } else {
      onChange([option]);
      setOpen(false);
    }
  };

  const MAX_VISIBLE = 2;

  const displayText =
    selected.length === 0
      ? placeholder
      : selected.length <= MAX_VISIBLE
        ? selected.map(getLabel).join(", ")
        : `${selected
            .slice(0, MAX_VISIBLE)
            .map(getLabel)
            .join(", ")} +${selected.length - MAX_VISIBLE}`;

  return (
    <div ref={dropdownRef} className="relative w-full">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="flex w-full items-center justify-between rounded-xl border px-4 py-3 md:py-4 text-sm font-medium bg-muted hover:border-gray-400 transition"
      >
        <span className="truncate capitalize">{displayText}</span>

        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 mt-2 w-full z-50 rounded-xl bg-muted border shadow-lg p-1 animate-in fade-in zoom-in-95">
          {/* <ul className="max-h-60 overflow-y-auto py-1 text-sm [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"> */}
          <ul className="max-h-60 overflow-y-auto py-2 text-sm scrollbar-hide space-y-1">
            {options.map((option) => {
              const value = getValue(option);
              const active = isSelected(option);

              return (
                <li
                  key={value}
                  onClick={() => handleSelect(option)}
                  className={`flex items-center justify-between px-4 py-2 rounded-md cursor-pointer transition ${
                    active
                      ? "bg-emerald-200 text-emerald-800 font-medium"
                      : "hover:hover:bg-emerald-400 dark:hover:bg-emerald-600"
                  }`}
                >
                  <span className="capitalize">{getLabel(option)}</span>
                  {active && <Check className="w-4 h-4" />}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MobileSelect;
