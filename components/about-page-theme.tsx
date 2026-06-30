"use client";

import { useEffect } from "react";

export function AboutPageTheme() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    html.classList.add("about-page");
    html.style.backgroundColor = "#000";
    body.style.backgroundColor = "#000";
    body.style.color = "#fff";

    return () => {
      html.classList.remove("about-page");
      html.style.backgroundColor = "";
      body.style.backgroundColor = "";
      body.style.color = "";
    };
  }, []);

  return null;
}
