"use client";

import { useState } from "react";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { ValueProps } from "./ValueProps";
import { HowItWorks } from "./HowItWorks";
import { FinalCta } from "./FinalCta";
import { Footer } from "./Footer";
import { Modal } from "./Modal";

export function Landing() {
  const [open, setOpen] = useState(false);
  const start = () => setOpen(true);

  return (
    <>
      <Nav onStart={start} />
      <main>
        <Hero onStart={start} />
        <ValueProps />
        <HowItWorks />
        <FinalCta onStart={start} />
      </main>
      <Footer />
      <Modal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
