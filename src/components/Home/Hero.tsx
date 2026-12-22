"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { fadeUp, scaleReveal, staggerContainerSlow } from "../../utils/animations";
import { profile } from "../../utils/profile";
import SplitText from "../SplitText";

export default function Hero() {
  return (
    <section id="home" className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 pb-6 sm:px-6 md:grid-cols-[1fr_minmax(0,0.82fr)] md:gap-12 lg:min-h-[min(800px,88svh)] lg:gap-20 lg:pb-0">
        <motion.div variants={staggerContainerSlow} initial="hidden" animate="show" className="relative z-10">
          <h1 className="font-funnel text-[clamp(3.75rem,9vw,8rem)] font-extrabold leading-none tracking-tight">
            <SplitText as="span">{profile.name}</SplitText>
          </h1>
          <motion.p variants={fadeUp} className="mt-3 font-jost text-2xl text-muted-foreground sm:text-3xl">
            {profile.title}
          </motion.p>
          <motion.p variants={fadeUp} className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            I build SaaS platforms, real-time applications, and client websites
            using React, Next.js, and Node.js.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={16} aria-hidden="true" /> {profile.location}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="btn-glow inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-85 sm:px-7">
              Let’s collaborate <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href={profile.resume} download={profile.resumeFilename} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition hover:bg-foreground/5 sm:px-7">
              Download CV <Download size={16} aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={scaleReveal}
          initial="hidden"
          animate="show"
          className="relative aspect-[1153/1364] w-full max-w-md self-end justify-self-center md:max-w-none md:justify-self-end lg:w-[min(50vw,610px,76svh)] xl:translate-x-[min(15rem,calc((100vw-80rem)/3))]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-9%] inset-y-[5%_0] bg-[radial-gradient(ellipse_at_50%_57%,var(--color-foreground),transparent_68%)] opacity-[0.12]"
          />
          <Image
            src={profile.portrait}
            alt="Portrait of Aswin AK"
            fill
            preload
            sizes="(min-width: 1024px) min(50vw, 610px, 76svh), (min-width: 768px) 45vw, (min-width: 480px) 448px, calc(100vw - 32px)"
            className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_89%,transparent)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
