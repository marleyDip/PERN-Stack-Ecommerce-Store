import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { axiosInstance } from "../lib/axios.js";
import { toast } from "react-toastify";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // ======================
  // Handle form submission
  // ======================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // send frontend to db through backend node js
      //console.log("Sending:", formData);

      // destructure from what backend return
      const { data } = await axiosInstance.post(
        "/contact/createContactMessage",
        formData,
      );

      //console.log("API response", data);

      toast.success(data.message);

      // Clear form after successful sending contact message
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const msg =
        err.response?.data?.message || err.message || "Failed to send message.";

      console.log("Error:", msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  // =============
  // SEO & OG tags
  // =============
  const title = "Contact Us | Deep Store";
  const description =
    "Get in touch with Deep Store. Find our customer support email, phone number, and address for inquiries and assistance.";
  const currentURL = window.location.href;

  return (
    <div>
      {/* SEO & OG tags */}
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={currentURL} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={currentURL} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />

        {/* Optional JSON-LD Organization info */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Deep Store",
            url: currentURL,
            //logo: "https://deepstore.com/logo.png",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+8801689190142",
              contactType: "customer support",
              email: "dip.akand9899@gmail.com",
            },
            address: {
              "@type": "PostalAddress",
              streetAddress: "Somespur Bazar, Rajapur, Belkuchi",
              addressLocality: "Sirajganj",
              addressRegion: "Rajshahi",
              postalCode: "3542",
              addressCountry: "BD",
            },
          })}
        </script>
      </Helmet>

      {/* Page Content */}
      <div className="min-h-screen bg-background py-20">
        {/* Glow */}
        {/* <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-[560px] h-[560px] bg-green-500/55 rounded-full blur-[200px] opacity-60 z-0" /> */}

        <div className="relative max-w-6xl mx-auto px-4 py-16">
          {/* Glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <div className="w-[560px] h-[560px] bg-green-500/55 rounded-full blur-[180px] opacity-60" />
          </div>

          {/* Glow */}
          {/* <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-green-500/55 rounded-full blur-[180px] opacity-60"
            />
          </div> */}

          {/* Info */}
          <div className="text-center mb-12 z-10">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Contact Us
            </h1>

            <div className="flex items-center p-1.5 rounded-full border border-green-900 text-sm w-fit mx-auto">
              <div className="flex items-center">
                <img
                  className="size-7 rounded-full border border-green-900"
                  src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=50"
                  alt="userImage1"
                />
                <img
                  className="size-7 rounded-full border border-green-900 -translate-x-2"
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=50"
                  alt="userImage2"
                />
                <img
                  className="size-7 rounded-full border border-green-900 -translate-x-4"
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=50&h=50&auto=format&fit=crop"
                  alt="userImage3"
                />
              </div>
              <p className="-translate-x-2 text-sm text-foreground">
                Get in touch with our team
              </p>
            </div>
          </div>

          {/* Contact Info & Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 z-10">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>

                <div className="text-base sm:text-lg">
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <a
                    href="mailto:dip.akand9899@gmail.com"
                    className="relative text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:origin-right hover:after:origin-left after:transition-transform after:duration-300"
                  >
                    dip.akand9899@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>

                <div className="text-base sm:text-lg">
                  <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                  <a
                    href="tel:+8801689190142"
                    className="relative text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
                  >
                    +880 (16) 8919-0142
                  </a>
                </div>
              </div>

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
                    className="relative text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer after:content-[''] after:absolute after:left-1/2 after:-bottom-1 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:w-full"
                  >
                    Somespur Bazar, Rajapur, Sirajganj.
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-secondary rounded-xl p-8 border border-white/10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name */}
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="px-4 py-3 bg-background border-2 border-border dark:border-white/20 rounded-lg focus:outline-none dark:focus:outline-none focus:border-green-600 dark:focus:border-green-700 text-foreground placeholder:text-black/50 dark:placeholder:text-white/50 transition dark:transition"
                    required
                  />

                  {/* Email */}
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="px-4 py-3 bg-background border-2 border-border dark:border-white/20 rounded-lg focus:outline-none dark:focus:outline-none focus:border-green-600 dark:focus:border-green-700 text-foreground placeholder:text-black/50 dark:placeholder:text-white/50 transition dark:transition"
                    required
                  />
                </div>

                {/* Subject */}
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-background border-2 border-border dark:border-white/20 rounded-lg focus:outline-none dark:focus:outline-none focus:border-green-600 dark:focus:border-green-700 text-foreground placeholder:text-black/50 dark:placeholder:text-white/50 transition dark:transition"
                  required
                />

                {/* Message */}
                <div className="relative">
                  <textarea
                    rows="6"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    onInput={(e) => {
                      e.target.style.height = "auto";
                      e.target.style.height = `${e.target.scrollHeight}px`;
                    }}
                    maxLength={500}
                    className="w-full px-4 py-3 bg-background border-2 border-border dark:border-white/20 rounded-lg focus:outline-none dark:focus:outline-none focus:border-green-600 dark:focus:border-green-700 text-foreground placeholder:text-black/50 dark:placeholder:text-white/50 transition dark:transition resize-none overflow-hidden"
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
                      <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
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

        {/* map */}
        {/* <div className="w-full">
          <div className="relative w-full h-0 pb-[40%]">
            <iframe
              src="https://www.google.com/maps?q=Deep+Software@24.360174,89.701940&hl=en&z=17&output=embed"
              className="absolute top-0 left-0 w-full h-full rounded-2xl shadow-lg"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div> */}
        {/* map */}
      </div>
    </div>
  );
};

export default Contact;

/* const response = await axiosInstance.post("/contact/createContactMessage", formData);
  console.log("API response", response);

response looks like this:
{
  data: {
    success: true,
    message: "Message sent successfully",
    data: {
      id: "...",
      name: "...",
      email: "...",
      subject: "...",
      message: "...",
      status: "new",
      created_at: "2026-01-09T..."
    }
  },
  status: 201,
  statusText: "Created",
  headers: {...},
  config: {...}
}
*/

/* <section className="relative min-h-screen pt-40  bg-black flex flex-col md:flex-row justify-center px-4 py-20 gap-20">
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-[560px] h-[560px] bg-green-500/35 rounded-full blur-[150px] opacity-60 z-0" />

        <div className="text-center md:text-left mt-12">
          <div className="flex items-center p-1.5 rounded-full border border-green-900 text-xs w-fit mx-auto md:mx-0">
            <div className="flex items-center">
              <img
                className="size-7 rounded-full border border-green-900"
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=50"
                alt="userImage1"
              />
              <img
                className="size-7 rounded-full border border-green-900 -translate-x-2"
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=50"
                alt="userImage2"
              />
              <img
                className="size-7 rounded-full border border-green-900 -translate-x-4"
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=50&h=50&auto=format&fit=crop"
                alt="userImage3"
              />
            </div>
            <p className="-translate-x-2 text-xs text-slate-200">
              Join community of 1m+ founders{" "}
            </p>
          </div>
          <h1 className="font-medium text-3xl md:text-5xl/15 bg-gradient-to-r from-white to-green-300 bg-clip-text text-transparent max-w-[470px] mt-4">
            Ready to Transform Your Digital Experience?
          </h1>
          <p className="text-sm/6 text-white max-w-[345px] mt-4 mx-auto md:mx-0">
            Let our design team craft a website that elevates your brand. Book a
            free session today.
          </p>
        </div>

        <div className="w-full max-w-lg bg-[#00A63E]/0 backdrop-blur-sm border border-white/10 rounded-xl p-8">
          <form className="space-y-6">
            <div>
              <label className="block text-white text-sm mb-2">Name</label>
              <input
                type="text"
                required
                placeholder="Eden Johnson"
                className="w-full bg-[#00A63E]/5 border border-white/20 rounded-lg px-4 py-3 text-white/40 placeholder:text-white/40 placeholder:text-sm focus:outline-none focus:border-green-600 transition"
              />
            </div>

            <div>
              <label className="block text-white text-sm mb-2">Email</label>
              <input
                type="email"
                required
                placeholder="Eden@example.com"
                className="w-full bg-[#00A63E]/5 border border-white/20 rounded-lg px-4 py-3 text-white/40 placeholder:text-white/40 placeholder:text-sm focus:outline-none focus:border-green-600 transition"
              />
            </div>

            <div>
              <label className="block text-white text-sm mb-2">Message</label>
              <textarea
                placeholder="Write your message here..."
                rows="4"
                required
                className="w-full bg-[#00A63E]/5 border border-white/20 rounded-lg px-4 py-3 text-white/40 placeholder:text-white/40 placeholder:text-sm focus:outline-none focus:border-green-600 transition resize-none"
              ></textarea>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-xs md:text-sm text-white/60 max-w-3xs">
                By submitting, you agree to our{" "}
                <span className="text-white">Terms</span> and{" "}
                <span className="text-white">Privacy Policy</span>.
              </p>
              <button
                type="submit"
                className="bg-gradient-to-r from-green-950 to-green-600 hover:from-green-600 hover:to-green-950 text-white text-sm px-8 md:px-16 py-3 rounded-full transition duration-300 cursor-pointer"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>




       Page Content 
      <div className="min-h-screen bg-background pt-20">
        <div className="max-w-6xl mx-auto px-4 py-16">
           Info 
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground">
              Get in touch with our team
            </p>
          </div>


         Contact Info & Form 
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
             Contact Info 
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>

                <div className="text-base sm:text-lg">
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <a
                    href="mailto:dip.akand9899@gmail.com"
                    className="relative text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:origin-right hover:after:origin-left after:transition-transform after:duration-300"
                  >
                    dip.akand9899@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>

                <div className="text-base sm:text-lg">
                  <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                  <a
                    href="tel:+8801689190142"
                    className="relative text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
                  >
                    +880 (16) 8919-0142
                  </a>
                </div>
              </div>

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
                    className="relative text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer after:content-[''] after:absolute after:left-1/2 after:-bottom-1 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:w-full"
                  >
                    Somespur Bazar, Rajapur, Sirajganj.
                  </a>
                </div>
              </div>
            </div>

            Contact Form 
            <div className="bg-secondary rounded-xl p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  Name 
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                    required
                  />

                   Email 
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                    required
                  />
                </div>

                 Subject 
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  required
                />

                 Message 
                <div className="relative">
                  <textarea
                    rows="6"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    onInput={(e) => {
                      e.target.style.height = "auto";
                      e.target.style.height = `${e.target.scrollHeight}px`;
                    }}
                    maxLength={500}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground resize-none overflow-hidden"
                    required
                  />

                   Character Counter (ONLY when text exists) 
                  {formData.message.trim() !== "" && (
                    <span className="pointer-events-none absolute bottom-3 right-3 text-xs font-semibold text-muted-foreground">
                      {formData.message.length}/500
                    </span>
                  )}
                </div>

                 Submit Button 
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
                      <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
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

         map 
        <div className="w-full">
          <div className="relative w-full h-0 pb-[40%]">
            16:9 ratio

            <iframe
              src="https://www.google.com/maps?q=Deep+Software@24.360174,89.701940&hl=en&z=17&output=embed"
              className="absolute top-0 left-0 w-full h-full rounded-2xl shadow-lg"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
         map 
      </div>
*/
