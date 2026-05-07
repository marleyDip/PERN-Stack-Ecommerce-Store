import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { axiosInstance } from "../lib/axios.js";
import { toast } from "react-toastify";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // ======================
  // Handle form submission
  // ======================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      //console.log("Sending", email);

      // Backend expects === { email: "example@mail.com" }, so send it object { email } always
      const { data } = await axiosInstance.post(
        "/newsletter/createNewsletterSubscribers",
        { email },
      );

      //console.log("API Response", data);

      toast.success(data.message);

      //Clear form
      setEmail("");
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";

      console.log("Error:", msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16">
      <div className="glass-panel text-center">
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 mx-auto mb-6 gradient-primary rounded-full flex items-center justify-center">
            <Mail className="w-8 h-8 text-primary-foreground" />
          </div>

          <h2 className="text-3xl font-bold text-foreground mb-4">
            Stay in the Loop
          </h2>

          <p className="text-xl text-muted-foreground mb-8">
            Subscribe to our newsletter and be the first to know about exclusive
            deals, new arrivals, and special offers.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              {/* Email */}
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
                  <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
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

          <p className="text-sm text-muted-foreground mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;

/* Wrong POST payload

You are sending:

axiosInstance.post(
  "/newsletter/createNewsletterSubscribers",
  email
);

But email is a string.

Backend almost certainly expects === { email: "example@mail.com" }

You defined === const [email, setEmail] = useState("");

But you reset like this === setEmail({ email: "" }); // object instead of string
This will break the input.

      setEmail("")
*/
