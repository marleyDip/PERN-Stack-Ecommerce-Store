import { Mail, Phone, MapPin, Send } from "lucide-react";

import { useState } from "react";
import { useLocation } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { createContactMessage } from "../store/slices/contactSlice";

import AppHelmet from "../components/AppHelmet";
import { buildSEO } from "../utils/seo";
import { buildContactSchema } from "../utils/seoSchema";

const Contact = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  // Debug State
  // const state = useSelector((state) => state);
  // console.log(state);

  const { loading } = useSelector((state) => state.contact);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // ===================
  // Handle Input Change
  // ==================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // const handleChange = (e) => {
  //   setFormData({
  //     ...formData,
  //     [e.target.name]: e.target.value,
  //   });
  // };

  // ======================
  // Handle form submission
  // ======================
  const handleSubmit = (e) => {
    e.preventDefault();

    // Dispatch the createContactMessage action with formData
    dispatch(createContactMessage(formData));

    // Optionally, you can reset the form after submission
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  // =============
  // SEO & OG tags
  // =============
  const seo = buildSEO({
    type: "contact",
  });

  return (
    <>
      {/* ===== SEO & OG tags ===== */}
      <AppHelmet
        key={location.pathname}
        {...seo}
        schema={buildContactSchema()}
      />

      {/* ===== Page Content ===== */}
      <div className="min-h-screen bg-background py-20">
        <div className="relative max-w-6xl mx-auto px-4 py-8 md:py-16">
          {/* ===== Glow ===== */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <div className="w-[560px] h-[560px] bg-green-500/55 rounded-full blur-[180px] opacity-60" />
          </div>

          {/* ===== Header ===== */}
          <div className="text-center mb-12 z-10">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Contact Us
            </h1>

            {/* Image */}
            <div className="flex items-center p-1.5 rounded-full border border-green-900 text-sm w-fit mx-auto">
              <div className="flex items-center">
                <img
                  className="size-7 rounded-full border border-green-900"
                  src="/contact/userImage1.jpg"
                  alt="userImage1"
                />

                <img
                  className="size-7 rounded-full border border-green-900 -translate-x-2"
                  src="/contact/userImage2.jpg"
                  alt="userImage2"
                />

                <img
                  className="size-7 rounded-full border border-green-900 -translate-x-4"
                  src="/contact/userImage3.avif"
                  alt="userImage3"
                />
              </div>

              <p className="-translate-x-2 text-sm text-foreground">
                Get in touch with our team
              </p>
            </div>
          </div>

          {/* ===== Contact Info & Form ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 z-10">
            {/* ===== Contact Info ===== */}
            <div className="space-y-8">
              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>

                <div className="text-base sm:text-lg">
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <a
                    href="mailto:dip.akand9899@gmail.com"
                    className="pseudoButtonRight"
                  >
                    dip.akand9899@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>

                <div className="text-base sm:text-lg">
                  <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                  <a href="tel:+8801689190142" className="pseudoButtonLeft">
                    +880 (16) 8919-0142
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>

                <div className="text-base sm:text-lg">
                  <h3 className="font-semibold text-foreground mb-1">
                    Address
                  </h3>

                  <a
                    href="https://maps.app.goo.gl/DU2Z1NS3trbmnbcv6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pseudoButtonCenter"
                  >
                    Somespur Bazar, Rajapur, Sirajganj.
                  </a>
                </div>
              </div>
            </div>

            {/* ===== Contact Form ===== */}
            <div className="bg-secondary rounded-xl p-8 border border-white/10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name */}
                  <input
                    type="text"
                    placeholder="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="contactButton"
                    required
                  />

                  {/* Email */}
                  <input
                    type="email"
                    placeholder="Your Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="contactButton"
                    required
                  />
                </div>

                {/* Subject */}
                <input
                  type="text"
                  placeholder="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="contactButton w-full"
                  required
                />

                {/* Message */}
                <div className="relative">
                  <textarea
                    rows={6}
                    placeholder="Your Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onInput={(e) => {
                      e.target.style.height = "auto";
                      e.target.style.height = `${e.target.scrollHeight}px`;
                    }}
                    maxLength={500}
                    className="contactButton w-full resize-none overflow-hidden"
                    required
                  />

                  {/* Character Counter (ONLY when text exists) */}
                  {formData.message.trim() !== "" && (
                    <span className="pointer-events-none absolute bottom-3 right-3 text-xs font-semibold text-muted-foreground">
                      {formData.message.length}/500
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-3 ${
                    loading
                      ? "opacity-70 cursor-not-allowed"
                      : "hover:bg-primary/90 hover:glow-on-hover"
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="loadingButton" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
