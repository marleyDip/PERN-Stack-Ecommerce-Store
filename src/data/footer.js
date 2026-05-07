import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export const footerLinks = {
  company: [
    { name: "About Us", path: "/about" },
    { name: "Careers", path: "/#" },
    { name: "Team Members", path: "/team-members" },
    { name: "Blogs", path: "/blogs" },
  ],

  customer: [
    { name: "Contact Us", path: "/contact" },
    { name: "FAQ", path: "/faq" },
    { name: "Shipping Info", path: "#" },
    { name: "Returns", path: "#" },
  ],

  legal: [
    { name: "Privacy Policy", path: "#" },
    { name: "Terms of Service", path: "#" },
    { name: "Cookie Policy", path: "#" },
    { name: "Security", path: "#" },
  ],
};

export const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];
