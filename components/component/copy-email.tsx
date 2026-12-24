"use client";

import React, { useEffect, useState } from "react";
import { SITE } from "@/lib/content";

const LABELS = {
  idle: "Copy my email",
  copied: "Email copied",
  // The browser can refuse clipboard access: show the address instead.
  blocked: SITE.email,
};

const CopyEmail = () => {
  const [state, setState] = useState<keyof typeof LABELS>("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const timer = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setState("copied");
    } catch {
      setState("blocked");
    }
  };

  return (
    <button type="button" onClick={copy} className="btn btn-outline btn-lg">
      <span aria-live="polite">{LABELS[state]}</span>
    </button>
  );
};

export default CopyEmail;
