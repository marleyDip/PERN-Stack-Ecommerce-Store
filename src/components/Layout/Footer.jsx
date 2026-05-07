import { Mail, Phone, MapPin, Send } from "lucide-react";

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { createNewsletterSubscriber } from "../../store/slices/contactSlice.js";

import { footerLinks, socialLinks } from "../../data/footer.js";

const Footer = () => {
  const dispatch = useDispatch();

  const { loading, success } = useSelector((state) => state.contact);

  const [email, setEmail] = useState("");

  // ======================
  // Handle form submission
  // ======================
  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(createNewsletterSubscriber(email));
  };

  useEffect(() => {
    if (success) {
      setEmail("");
    }
  }, [success]);

  return (
    <footer className="glass border-t border-[hsla(var(--glass-border))]">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        {/* ===== Brand & Contact and Links ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 text-center md:text-left">
          {/* ===== Brand & Contact ===== */}
          <div className="lg:col-span-1">
            {/* Brand Logo */}
            <h2 className="text-2xl font-bold gradient-primary bg-clip-text text-transparent mb-4">
              Deep Store
            </h2>

            {/* <img src="/logo2.png" alt="Logo" className="h-12 w-auto mb-4" /> */}

            {/* Brand Description */}
            <p className="text-muted-foreground mb-6 font-medium">
              Your trusted partner for online shopping. Discover amazing
              products with exceptional quality and service.
            </p>

            {/* ===== Contact Info ===== */}
            <div className="space-y-3 font-medium">
              {/* Email */}
              {/* <div className="flex items-center space-x-3 text-muted-foreground group">
                <Mail className="w-5 h-5 group-hover:text-primary group-hover:scale-110 transition" />

                <a
                  href="mailto:dip.akand9899@gmail.com"
                  className="pseudoButtonRight after:h-[1px]"
                >
                  dip.akand9899@gmail.com
                </a>
              </div> */}

              <a
                href="mailto:dip.akand9899@gmail.com"
                className="flex items-center justify-center md:justify-start gap-3 text-muted-foreground"
              >
                <Mail className="w-5 h-5 text-primary" />

                <span className="pseudoButtonRight after:h-[1px]">
                  dip.akand9899@gmail.com
                </span>
              </a>

              {/* Phone */}
              <a
                href="tel:+8801689190142"
                className="flex items-center justify-center md:justify-start gap-3 text-muted-foreground"
              >
                <Phone className="w-5 h-5 text-primary" />

                <span className="pseudoButtonLeft after:h-[1px]">
                  +880 (16) 8919-0142
                </span>
              </a>

              {/* Address */}
              <a
                href="https://maps.app.goo.gl/DU2Z1NS3trbmnbcv6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-3 text-muted-foreground"
              >
                <MapPin className="w-5 h-5 text-primary" />

                <span className="pseudoButtonCenter after:h-[1px]">
                  Somespur Bazar, Rajapur, Sirajganj.
                </span>
              </a>
            </div>
          </div>

          {/* ===== Company Links ===== */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Company
            </h3>

            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary font-medium hover:underline hover:underline-offset-8 hover:decoration-2 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== Customer Service ===== */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Customer Service
            </h3>

            <ul className="space-y-2">
              {footerLinks.customer.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary font-medium opacity-80 hover:opacity-100 transition-opacity duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ===== Legal ===== */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Legal
            </h3>

            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="inline-block text-muted-foreground font-medium hover:text-primary hover:translate-x-2 hover:scale-105 active:scale-95 transition-transform duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== Newsletter Signup ===== */}
        <div className="glass-panel mb-12">
          {/* Header */}
          <div className="text-center mb-6">
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Stay Connected
            </h3>

            <p className="text-muted-foreground">
              Subscribe to our newsletter for exclusive offers and updates
            </p>
          </div>

          {/* Newsletter Signup Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            {/* Email */}
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
              required
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`px-6 py-3 gradient-primary text-primary-foreground rounded-lg animate-smooth font-semibold flex items-center justify-center space-x-2 ${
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
        </div>

        {/* ===== Social Links & Copyright ===== */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[hsla(var(--glass-border))]">
          {/* Social Links */}
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="p-2 glass-card hover:glow-on-hover animate-smooth hover:-translate-y-0.5 transition-all duration-200"
              >
                <social.icon className="w-5 h-5 text-primary" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            {/* <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} DeepShop. All rights reserved.
            </p> */}

            <p className="text-muted-foreground text-sm">
              &copy; {new Date().getFullYear()} DeepShop. All rights reserved.
            </p>

            <p className="text-muted-foreground text-xs mt-1">
              <a
                href="https://marleydip.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="pseudoButtonRight after:h-[1px]"
              >
                Developed By Md Sofian Hasan
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

/* <footer className="glass border-t border-[hsla(var(--glass-border))] mt-16">

  </footer>;
*/
