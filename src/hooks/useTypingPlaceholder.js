import { useEffect, useState } from "react";

const useTypingPlaceholder = ({
  desktopTexts = [],
  mobileTexts = [],
  pauseTime = 1200,
  typingSpeed = 80,
  deletingSpeed = 50,
  disable = false, // e.g. when user types
}) => {
  const [texts, setTexts] = useState(desktopTexts);
  const [placeholder, setPlaceholder] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // =========================
  // Responsive text switching
  // =========================
  useEffect(() => {
    const handleResize = () => {
      setTexts(window.innerWidth < 640 ? mobileTexts : desktopTexts);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [desktopTexts, mobileTexts]);

  // ================
  // Typing animation
  // ================
  useEffect(() => {
    if (disable || texts.length === 0) return;

    const speed = isDeleting ? deletingSpeed : typingSpeed;
    const currentText = texts[textIndex];

    const handleTyping = () => {
      setPlaceholder((prev) => {
        if (isDeleting) return currentText.substring(0, prev.length - 1);
        return currentText.substring(0, prev.length + 1);
      });

      // pause before deleting
      if (!isDeleting && placeholder === currentText) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      }

      // move to next text
      if (isDeleting && placeholder === "") {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % texts.length);
      }
    };

    const timer = setTimeout(handleTyping, speed);
    return () => clearTimeout(timer);
  }, [
    placeholder,
    isDeleting,
    textIndex,
    texts,
    pauseTime,
    typingSpeed,
    deletingSpeed,
    disable,
  ]);

  return placeholder;
};

export default useTypingPlaceholder;

/* import { useEffect, useState } from "react";

const useTypingPlaceholder = ({
  desktopTexts = [],
  mobileTexts = [],
  pauseTime = 1200,
  typingSpeed = 80,
  deletingSpeed = 50,
  disable = false,
}) => {
  const [placeholder, setPlaceholder] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // ===========================
  // Detect screen size (stable)
  // ===========================
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");

    const handleChange = (e) => setIsMobile(e.matches);

    handleChange(mediaQuery);
    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // derive texts (NO state update loop)
  const texts = isMobile ? mobileTexts : desktopTexts;

  // ================
  // Typing animation
  // ================
  useEffect(() => {
    if (disable || texts.length === 0) return;

    const speed = isDeleting ? deletingSpeed : typingSpeed;
    const currentText = texts[textIndex % texts.length];

    const timer = setTimeout(() => {
      setPlaceholder((prev) => {
        if (isDeleting) return currentText.substring(0, prev.length - 1);
        return currentText.substring(0, prev.length + 1);
      });

      if (!isDeleting && placeholder === currentText) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      }

      if (isDeleting && placeholder === "") {
        setIsDeleting(false);
        setTextIndex((prev) => prev + 1);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [
    placeholder,
    isDeleting,
    textIndex,
    texts,
    pauseTime,
    typingSpeed,
    deletingSpeed,
    disable,
  ]);

  return placeholder;
};

export default useTypingPlaceholder;
*/

/* This line in your previous version:

    setTexts(e.matches ? mobileTexts : desktopTexts);

causes:
    new array reference each render
    triggers useEffect
    calls setTexts
    infinite loop

Key Rule (very important)
    Never put non-memoized arrays/objects in useEffect dependencies if they trigger state updates.

Final Result
    No more infinite loop
    Smooth typing animation
    Fully reusable hook
    Mobile responsive
*/
