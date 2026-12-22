"use client";

import { memo } from "react";
import { Mail, Github, Instagram, Linkedin, Phone, ArrowUpRight } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp, hoverScale } from "../../utils/animations";
import { profile } from "../../utils/profile";
import ContactForm from "./ContactForm";
import SplitText from "../SplitText";

/* =======================
   COMPONENT
   ======================= */

const Contact: React.FC = () => {
  const socialLinks = [
    {
      platform: "Email",
      handle: profile.email,
      icon: <Mail strokeWidth={1.5} className="h-6 w-6" />,
      href: `mailto:${profile.email}`,
    },
    {
      platform: "Phone",
      handle: profile.phone,
      icon: <Phone strokeWidth={1.5} className="h-6 w-6" />,
      href: profile.phoneHref,
    },
    {
      platform: "LinkedIn",
      handle: "Professional profile",
      icon: <Linkedin strokeWidth={1.5} className="h-6 w-6" />,
      href: profile.linkedin,
      external: true,
    },
    {
      platform: "GitHub",
      handle: "AswinAK1",
      icon: <Github strokeWidth={1.5} className="h-6 w-6" />,
      href: profile.github,
      external: true,
    },
    {
      platform: "Instagram",
      handle: "@code.with.aswin",
      icon: <Instagram strokeWidth={1.5} className="h-6 w-6" />,
      href: profile.instagram,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="scroll-mt-14 py-8 lg:py-16 sm:px-2 relative z-20"
    >
      <div className="bg-foreground text-background rounded-2xl px-6 py-8 sm:py-10 sm:px-10 md:py-14">
        <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-22 items-start opacity-100">
          {/* ================= LEFT — EDITORIAL ================= */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
          >
            <h2 className="font-funnel max-w-xl text-[clamp(3.5rem,8vw,6rem)]
                       font-black leading-[1] tracking-tight">
              <SplitText as="span" className="block">Let's build</SplitText>
              <SplitText as="span" className="block">something</SplitText>
              <SplitText as="span" className="mt-2 block font-light text-background/70">
                worth shipping
              </SplitText>
            </h2>

            <motion.p
              variants={fadeUp}
              className="mt-10 max-w-lg text-lg sm:text-xl text-background/80 leading-relaxed"
            >
              Get in touch about a project, a full-stack role, or a collaboration.
            </motion.p>

          </motion.div>

          {/* ================= RIGHT — SOCIAL CARDS ================= */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            {/* Depth outline */}
            <div
              className="absolute inset-0 -translate-x-4 -translate-y-4
                          rounded-3xl border border-border/40 hidden sm:block"
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="relative rounded-3xl sm:border border-border
                       sm:p-8 lg:p-10 space-y-4 bg-foreground flex flex-col justify-center h-full"
            >
              {socialLinks.map((link) => (
                <motion.a
                  key={link.platform}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  variants={fadeUp}
                  whileHover={hoverScale}
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex items-center justify-between
                           w-full rounded-2xl border border-border/50 px-4 py-5 sm:px-6
                           bg-transparent text-background transition-all duration-300
                           hover:bg-background hover:text-foreground hover:border-transparent cursor-pointer"
                >
                  <div className="flex items-center gap-3 sm:gap-5">
                    <span className="p-2 rounded-full border border-border/20 group-hover:border-foreground/20 transition-colors">
                      {link.icon}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold leading-tight">
                        {link.platform}
                      </h3>
                      <p className="break-all text-sm opacity-70 font-light group-hover:opacity-80">
                        {link.handle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight className="h-5 w-5 shrink-0 opacity-40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* ================= CONTACT FORM ================= */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="mt-14 lg:mt-20 pt-10 border-t border-background/15 max-w-2xl"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs tracking-widest uppercase text-background/50 mb-6"
          >
            Message me on WhatsApp
          </motion.p>
          <ContactForm />
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default memo(Contact);
