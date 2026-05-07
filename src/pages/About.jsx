import aboutBg from "../assets/aboutBg.png";
import { useLocation } from "react-router-dom";

import { values } from "../data/about";

import AppHelmet from "../components/AppHelmet";
import { buildSEO } from "../utils/seo";

const About = () => {
  const location = useLocation();

  // const seo = {
  //   title: "About Deep Store | Who We Are",
  //   description:
  //     "Learn about Deep Store, our mission, values, and commitment to delivering the best products and services online.",
  //   path: location.pathname,
  //   noIndex: false,
  // };

  // ===
  // SEO
  // ===
  const seo = buildSEO({
    type: "about",
  });

  return (
    <>
      {/* ===== SEO & OG tags ===== */}
      <AppHelmet key={location.pathname} {...seo} />

      {/* ===== Page Content ===== */}
      <div className="min-h-screen bg-background py-20">
        <div className="max-w-5xl mx-auto px-4 py-8 md:py-16">
          {/* Header */}
          <div className="text-center mb-20">
            <h1 className="text-5xl font-bold mb-6">
              About{" "}
              <span className="bg-gradient-to-t from-indigo-600 to-background p-1 bg-left inline-block bg-no-repeat">
                Deep Store
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We are more than an online store - we are a growing community of
              shoppers and trusted brands.
            </p>
          </div>

          {/* <p class="text-center font-medium text-purple-400 px-10 py-1.5 rounded-full bg-purple-950 border border-purple-800 w-max mx-auto">
            Features
          </p> */}

          {/* Our Story */}
          <div
            className="p-10 rounded-xl mb-10 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${aboutBg})` }}
          >
            <h1 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              Our Story
            </h1>

            <div className="h-[3px] w-32 my-1 bg-gradient-to-l from-transparent to-white" />

            <p className="text-lg leading-relaxed text-white text-justify">
              Deep Store began with a simple idea: shopping should be enjoyable
              and stress-free. What started as a small project turned into a
              trusted marketplace serving thousands across the world. Our
              journey continues as we focus on innovation and exceptional
              customer care.
            </p>
          </div>

          {/* Our Mission */}
          <div className="p-10 rounded-xl mb-10 bg-[url('/aboutBg.png')] bg-cover bg-center bg-no-repeat">
            <h1 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              Our Mission
            </h1>

            <div className="h-[3px] w-32 my-1 bg-gradient-to-l from-transparent to-white" />

            <p className="text-lg leading-relaxed text-white text-justify">
              Our mission is to connect people with products that improve their
              everyday lives. We strive to offer quality, service, and trust in
              every order - ensuring a shopping experience that feels personal,
              secure, and delightful.
            </p>
          </div>

          {/* Our Vision */}
          {/* <div className="p-10 rounded-xl mb-20 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/banners/image-2.png')] bg-cover bg-center bg-no-repeat"> */}

          <div className="p-10 rounded-xl mb-20 bg-[url('/aboutBg.png')] bg-cover bg-center bg-no-repeat">
            <h1 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              Our Vision
            </h1>

            <div className="h-[3px] w-32 my-1 bg-gradient-to-l from-transparent to-white" />

            <p className="text-lg leading-relaxed text-white text-justify">
              To redefine online shopping by creating a seamless, trustworthy,
              and customer-first marketplace driven by innovation and care. We
              strive to build a trusted digital marketplace that connects people
              with quality products, transparent pricing, and exceptional
              service - anytime, anywhere.
            </p>
          </div>

          {/* Values */}
          <div className="flex flex-col items-center justify-center text-center mb-10">
            <h2 className="text-4xl font-semibold mb-2 text-primary">
              Our Core Values
            </h2>

            <div className="h-[3px] w-40 bg-gradient-to-l from-transparent to-primary" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-[#020204] to-[#191130] border border-border hover:border-primary/50 rounded-xl p-8 hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-5 bg-primary/10 rounded-full flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="text-gray-100 text-xl font-semibold mb-2">
                  {value.title}
                </h3>

                {/* <p className="text-muted-foreground leading-relaxed"> */}
                <p className="text-gray-200 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default About;

/* <div className="bg-[url('/aboutBg.png')] bg-cover bg-center bg-no-repeat">

    => you’re not “fetching from the internet.” That url(...) is just the CSS syntax for setting a background image.

Why url(...) is required -
  - CSS background images always use the url() function.
  - Even if the file is local (like /aboutBg.png in your Vite public folder), you must wrap it in url(...).
  - Tailwind’s arbitrary value syntax (bg-[...]) expects valid CSS inside the brackets, so url(...) is the correct way.

Local file in Vite
If you put aboutBg.png in your public folder:
<div className="bg-[url('/aboutBg.png')] bg-cover bg-center bg-no-repeat">
</div>


That resolves to http://localhost:5173/aboutBg.png in dev, or /aboutBg.png in production.

Alternative (import from src/assets)
If you don’t want url(...), you can import the image in JS and use inline style:
import aboutBg from "../assets/aboutBg.png";

<div
  className="bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url(${aboutBg})` }}
>
</div>

  => So the short answer: CSS background images always require url(...). It’s not about remote vs local — it’s just the CSS function that tells the browser “this is an image file.
*/

/* Hover = blue
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
    {team.map((member) => (
      <div
        key={member.id}
        className="group hover:border-blue-600 hover:bg-blue-600 bg-white border border-gray-300/60 rounded-xl p-8 text-center shadow-lg hover:shadow-lg transition w-full max-w-sm mx-auto cursor-pointer"
      >
        <img
          className="w-24 h-24 rounded-full mx-auto object-cover shadow-md"
          src={member.image}
          alt={member.name}
        />

        <h2 className="text-gray-700 group-hover:text-white text-lg font-bold mt-2">
          {member.name}
        </h2>

        <p className="text-gray-500 group-hover:text-white/80 font-semibold">
          {member.role}
        </p>

        <p className="text-gray-500/60 group-hover:text-white/60 mt-4 font-medium text-center">
          {member.bio}
        </p>

        <div className="flex items-center justify-center space-x-4 mt-6 text-gray-500 group-hover:text-white">
          <a
            href={member.facebook}
            target="_blank"
            title="Opens in new tab"
            rel="noopener noreferrer"
            aria-label={`${member.name} LinkedIn`}
            className="p-2.5 glass-card hover:glow-on-hover animate-smooth rounded-full group-hover:scale-105 group-hover:active:scale-95 hover:-translate-y-0.5 transition-transform duration-200"
          >
            <Facebook size={20} />
          </a>

          <a
            href={member.linkedin}
            target="_blank"
            title="Opens in new tab"
            rel="noopener noreferrer"
            aria-label={`${member.name} LinkedIn`}
            className="p-2.5 glass-card hover:glow-on-hover animate-smooth rounded-full group-hover:scale-105 group-hover:active:scale-95 hover:-translate-y-0.5 transition-transform duration-200"
          >
            <Linkedin size={20} />
          </a>

          <a
            href={member.github}
            target="_blank"
            title="Opens in new tab"
            rel="noopener noreferrer"
            aria-label={`${member.name} Github`}
            className="p-2.5 glass-card hover:glow-on-hover animate-smooth rounded-full group-hover:scale-105 group-hover:active:scale-95 hover:-translate-y-0.5 transition-transform duration-200"
          >
            <Github size={20} />
          </a>
        </div>
      </div>
    ))}
  </div>
*/

/* Front & Back Card
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
    {team.map((member, index) => (
      <div
        key={index}
        className="group relative w-full max-w-sm mx-auto h-[380px] [perspective:1200px]"
      >
        <div className="relative w-full h-full transition-transform duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
          FRONT
          <div className="absolute inset-0 rounded-2xl border border-border bg-background shadow-lg overflow-hidden flex flex-col [backface-visibility:hidden]">

            <div className="h-64 w-full overflow-hidden">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col items-center justify-center px-6 flex-1 text-center">
              <h3 className="text-lg font-semibold text-foreground">
                {member.name}
              </h3>

              <div className="border text-sm font-semibold text-gray-500 border-gray-200 hover:bg-gray-100 transition cursor-pointer px-6 py-1 rounded-full mt-2">
                <p className="mb-1">{member.role}</p>
              </div>

              <p className="text-xs text-muted-foreground mt-2">
                {member.email || "dip.akand9899@gmail.com"}
              </p>

              Hover hint
              <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition">
                <span>Hover to view profile</span>
                <span className="translate-x-0 group-hover:translate-x-1 transition">
                  →
                </span>
              </div>
            </div>
          </div>

          BACK
          <div className="absolute inset-0 rounded-2xl bg-primary text-primary-foreground shadow-xl p-6 flex flex-col items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
            <p className="text-sm font-semibold leading-relaxed text-center opacity-95 mb-2">
              {member.bio}
            </p>

            Internal navigation (your app routes)	<Link /> (react-router)
            External website (Facebook, LinkedIn, etc.)	<a href="..."> ✅ 


            <div className="flex items-center justify-center gap-6 mt-2">
              <a
                href={member.facebook}
                target="_blank"
                title="Opens in new tab"
                rel="noopener noreferrer"
                aria-label={`${member.name} LinkedIn`}
                className="p-2.5 glass-card hover:glow-on-hover animate-smooth rounded-full group-hover:scale-105 group-hover:active:scale-95 hover:-translate-y-0.5 transition-transform duration-200"
              >
                <Facebook size={20} />
              </a>

              <a
                href={member.linkedin}
                target="_blank"
                title="Opens in new tab"
                rel="noopener noreferrer"
                aria-label={`${member.name} LinkedIn`}
                className="p-2.5 glass-card hover:glow-on-hover animate-smooth rounded-full group-hover:scale-105 group-hover:active:scale-95 hover:-translate-y-0.5 transition-transform duration-200"
              >
                <Linkedin size={20} />
              </a>

              <a
                href={member.github}
                target="_blank"
                title="Opens in new tab"
                rel="noopener noreferrer"
                aria-label={`${member.name} Github`}
                className="p-2.5 glass-card hover:glow-on-hover animate-smooth rounded-full group-hover:scale-105 group-hover:active:scale-95 hover:-translate-y-0.5 transition-transform duration-200"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
*/
