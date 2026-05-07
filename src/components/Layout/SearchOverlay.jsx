import { useState } from "react";
import { X, Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toggleSearchBar } from "../../store/slices/popupSlice";

const SearchOverlay = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isSearchBarOpen } = useSelector((state) => state.popup);
  if (!isSearchBarOpen) return null;

  // ===============================================================
  // encodeURIComponent() is used to safely put text inside a URL so it doesn’t break or cause errors.
  // encodeURIComponent() always returns a STRING. Because URLs must be text, so JavaScript automatically converts the input to a string, then encodes it.
  // ===============================================================
  const handleSearch = () => {
    if (searchQuery.trim() !== "") {
      dispatch(toggleSearchBar());
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50">
        {/* Glass Background */}
        <div className="absolute inset-0 backdrop-blur-md bg-[hsla(var(--glass-bg))]">
          <div className="relative z-10 animate-slide-in-top">
            <div className="glass-panel m-6 max-w-[90vw] sm:max-w-[85vw] md:max-w-2xl mx-auto">
              {/* Header & Close Icon Button */}
              <div className="flex items-center justify-between mb-6">
                {/* Header */}
                <h2 className="text-xl font-semibold text-primary">
                  Search Products
                </h2>

                {/* Close Icon Button */}
                <button
                  onClick={() => dispatch(toggleSearchBar())}
                  className="p-2 rounded-lg glass-card hover:glow-on-hover animate-smooth group hover:-translate-y-1 transition-transform duration-200"
                >
                  <X className="w-5 h-5 text-primary group-hover:rotate-90 hover:scale-110 hover:active:scale-95 transition-transform duration-200" />
                </button>
              </div>

              {/* Search Icon Button & Input Field */}
              <div className="relative group">
                {/* Search Icon Button */}
                <button
                  onClick={handleSearch}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"
                >
                  <Search className="w-5 h-5 text-primary group-hover:scale-110 group-hover:active:scale-95 hover:-translate-y-1 transition-transform duration-200" />
                </button>

                {/* Input Field */}
                <input
                  type="text"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className={`w-full pl-12 pr-4 py-3.5 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none transition-transform duration-400 ${
                    searchQuery ? "animate-none" : "animate-pulse"
                  } `}
                  autoFocus
                />
              </div>

              {/* Footer */}
              <div className="mt-6 text-center text-destructive-foreground">
                <p>Start typing to search for products...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchOverlay;

/*  Why do we use encodeURIComponent?

    Because URLs can only contain certain characters.
    If you put unsafe characters directly inside a URL, it will break.

For example:
    https://example.com/search?query=mobile phone & cover
    This URL has: spaces, &, special characters

These can confuse the browser or server.

So we encode it:
  = encodeURIComponent("mobile phone & cover")
Becomes:
  = mobile%20phone%20%26%20cover

Now the URL is safe:
  = https://example.com/search?query=mobile%20phone%20%26%20cover

🔥 When do you use it?
1️⃣ Search queries
const q = encodeURIComponent(searchText);
navigate(`/search?q=${q}`);

2️⃣ Dynamic route parameters
navigate(`/product/${encodeURIComponent(productName)}`);

3️⃣ Sending user input to APIs
fetch(`/api?city=${encodeURIComponent(cityName)}`);

4️⃣ Spaces, emojis, Bangla text, special characters
encodeURIComponent("বাংলাদেশ 💙 & React.js");

⚠️ What happens if you don’t use it?

    = API may receive broken data
    = Browser may cut the URL
    = Special characters may cause errors
    = Navigate() may fail
    = Search results won’t work correctly

❌ Without encoding:
        /search?query=a+b & c
        Browser thinks & c is a new query parameter → breaks

✔ With encoding:
        /search?query=a%2Bb%20%26%20c
        Now it's safe and correct.
*/

/*  encodeURI vs encodeURIComponent
Both are used to make URLs safe, but:

🔹 1. encodeURI() — for whole URLs
      It does NOT encode URL structure characters like:
      :, /, ?, &, =, #

Because these are needed to keep the URL format.
Example
    encodeURI("https://example.com/search?query=mobile phone & cover")

Result:
    https://example.com/search?query=mobile%20phone%20&%20cover
    → Notice: ?, =, & are not encoded.

🔹 2. encodeURIComponent() — for individual values
      It encodes everything (except letters, numbers, and a few safe characters).

Used for:
    = search parameters
    = dynamic route parameters
    = user input inside URLs

Example
    encodeURIComponent("mobile phone & cover")
Result:
      mobile%20phone%20%26%20cover
      → Notice: & becomes %26

🚀 Simple Rule (Super Easy):
Use For	                                           Method
Entire URL	                                       encodeURI()
URL parts (query, route params, user input)	       encodeURIComponent()

🔥 Real React Examples
✔ Correct – encoding search text
const q = encodeURIComponent(searchText);
navigate(`/search?q=${q}`);

✔ Correct – encoding product name in URL
navigate(`/product/${encodeURIComponent(name)}`);

❌ Wrong – using encodeURI here (it will break special chars)
navigate(`/product/${encodeURI(name)}`);

🧠 Easy way to remember
        encodeURI → URL
        encodeURIComponent → Component (part of URL)
*/
