import { Mail, Send } from "lucide-react";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createNewsletterSubscriber } from "../../store/slices/contactSlice";

const NewsletterSection = () => {
  const dispatch = useDispatch();

  const { loading, success } = useSelector((state) => state.contact);

  const [email, setEmail] = useState("");

  // ======================
  // Handle form submission
  // ======================
  const handleSubmit = (e) => {
    e.preventDefault();

    // Dispatch the createNewsletterSubscriber action with the email
    dispatch(createNewsletterSubscriber(email));
  };

  useEffect(() => {
    if (success) {
      setEmail("");
    }
  }, [success]);

  return (
    <section className="py-16">
      <div className="glass-panel text-center">
        {/* ===== Newsletter Content ===== */}
        <div className="max-w-2xl mx-auto">
          {/* Icon */}
          <div className="w-16 h-16 mx-auto mb-6 gradient-primary rounded-full flex items-center justify-center">
            <Mail className="w-8 h-8 text-primary-foreground" />
          </div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Stay in the Loop
          </h2>

          {/* Description */}
          <p className="text-xl text-muted-foreground mb-8">
            Subscribe to our newsletter and be the first to know about exclusive
            deals, new arrivals, and special offers.
          </p>

          {/* ===== Form ===== */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <div className="relative flex-1">
              {/* Email */}
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />

              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`px-8 py-4 gradient-primary text-primary-foreground rounded-lg animate-smooth font-semibold flex items-center justify-center space-x-2 ${
                loading
                  ? "opacity-70 cursor-not-allowed"
                  : "hover:glow-on-hover"
              }`}
            >
              {loading ? (
                <>
                  <div className="loadingButton" />
                  <span>Subscribing...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Subscribe</span>
                </>
              )}
            </button>
          </form>

          {/* Footer Text */}
          <p className="text-sm text-muted-foreground mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
