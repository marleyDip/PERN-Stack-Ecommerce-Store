import { Search, X } from "lucide-react";
import { useRef } from "react";

const SearchInput = ({
  value,
  onChange,
  placeholder = "Search...",
  onSearchChange, // handles ALL side effects
  className = "",
}) => {
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const newValue = e.target.value;

    onChange(newValue);
    onSearchChange?.(newValue); // handles typing
  };

  const handleClear = () => {
    onChange("");
    onSearchChange?.(""); // handles clearing (same flow)

    inputRef.current?.focus();
  };

  return (
    <div className={`relative w-full group ${className}`}>
      {/* Search Icon */}
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:scale-110 transition" />

      {/* Input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        className="w-full pl-10 pr-10 py-3 bg-secondary border border-border rounded-lg focus:outline-none text-foreground placeholder-muted-foreground transition-all duration-400 animate-pulse"
      />

      {/* Clear Button */}
      {value && (
        <button
          onMouseDown={(e) => e.preventDefault()}
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-red-500 transition"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
