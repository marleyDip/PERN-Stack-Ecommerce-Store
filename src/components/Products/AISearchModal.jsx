import { X, Search, Sparkles } from "lucide-react";

import { useState, useMemo } from "react";

import { useDispatch, useSelector } from "react-redux";
import { fetchProductWithAI } from "../../store/slices/productSlice";
import { toggleAIModal } from "../../store/slices/popupSlice";

import useTypingPlaceholder from "../../hooks/useTypingPlaceholder";

const AISearchModal = () => {
  const dispatch = useDispatch();

  const { aiSearching } = useSelector((state) => state.product);
  const { isAIPopupOpen } = useSelector((state) => state.popup);

  const [userPrompt, setUserPrompt] = useState("");

  // Example queries
  const exampleText = [
    "Find the best suitable GPU with Ryzen 5600X",
    "Find all leather jacket for men",
    "Find all red t-shirts for me",
  ];

  // ======================
  // Handle form submission
  // ======================
  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(fetchProductWithAI(userPrompt));
  };

  const desktopTexts = useMemo(
    () => [
      "Find a lightweight laptop for coding under BDT 80,000",
      "Suggest a gaming headset with strong bass and mic quality",
      "Show me budget smartphones with good camera performance",
    ],
    [],
  );

  const mobileTexts = useMemo(
    () => [
      "Laptop for coding under 80k",
      "Gaming headset with mic",
      "Budget phone with good camera",
    ],
    [],
  );

  const placeholder = useTypingPlaceholder({
    desktopTexts,
    mobileTexts,
    disable: !!userPrompt,
  });

  if (!isAIPopupOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background/95 backdrop-blur-md border border-border rounded-2xl p-8 w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          {/* Icon & Title */}
          <div className="flex items-center space-x-3">
            {/* Icon */}
            <div className="w-6 h-6 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white" />
            </div>

            {/* Title */}
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              AI Product Search
            </h2>
          </div>

          {/* Close Button */}
          <button
            onClick={() => dispatch(toggleAIModal())}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Description */}
        <p className="text-muted-foreground mb-6">
          Describe what you're looking for and our AI will find the perfect
          products for you.
        </p>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="relative">
            {/* Search Icon */}
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />

            {/* Input */}
            <input
              type="text"
              placeholder={placeholder}
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
              required
              autoFocus
            />

            {/* Clear Button */}
            {userPrompt && (
              <button
                onClick={() => setUserPrompt("")}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-red-500 transition"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={aiSearching || !userPrompt.trim()}
            className={`w-full py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg  font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 ${
              aiSearching && "animate-pulse"
            }`}
          >
            {aiSearching ? (
              <>
                <div
                  className={`w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin`}
                />
                <span>AI doing magic in the background ...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Search with AI</span>
              </>
            )}
          </button>
        </form>

        {/* Example Queries */}
        <div className="mt-6">
          <p className="text-sm text-muted-foreground mb-3">
            Try these examples:
          </p>

          <div className="flex flex-wrap gap-2">
            {exampleText.map((example) => (
              <button
                key={example}
                onClick={() => setUserPrompt(example)}
                className="px-3 py-1 bg-secondary text-foreground rounded-full text-xs sm:text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AISearchModal;

/* // Placeholder texts to rotate
  const desktopTexts = useMemo(
    () => [
      "Find a lightweight laptop for coding under BDT 80,000",
      "Suggest a gaming headset with strong bass and mic quality",
      "Show me budget smartphones with good camera performance",
    ],
    [],
  );

  // Shorter cycle for mobile
  const mobileTexts = useMemo(
    () => [
      "Laptop for coding under 80k",
      "Gaming headset with mic",
      "Budget phone with good camera",
    ],
    [],
  );

  const [texts, setTexts] = useState(desktopTexts);
  const [placeholder, setPlaceholder] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // ===============================
  // Detect screen size (responsive)
  // ===============================
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        // sm breakpoint → use mobile texts
        setTexts(mobileTexts);
      } else {
        setTexts(desktopTexts);
      }
    };

    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [desktopTexts, mobileTexts]);

   useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");

    const handleChange = (e) => {
      setTexts(e.matches ? mobileTexts : desktopTexts);
    };

    handleChange(mediaQuery); // initial run
    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [desktopTexts, mobileTexts]);

  // ================
  // Typing animation
  // ================
  useEffect(() => {
    if (userPrompt) return;

    const typingSpeed = isDeleting ? 50 : 80;
    const currentText = texts[textIndex];

    const handleTyping = () => {
      setPlaceholder((prev) => {
        if (isDeleting) return currentText.substring(0, prev.length - 1);
        return currentText.substring(0, prev.length + 1);
      });

      // when finished typing → pause → start deleting
      if (!isDeleting && placeholder === currentText) {
        setTimeout(() => setIsDeleting(true), 1200);
      }

      // when deleting done → move to next text
      if (isDeleting && placeholder === "") {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % texts.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [userPrompt, placeholder, isDeleting, textIndex, texts]);
*/
