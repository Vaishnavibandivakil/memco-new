"use client";
import { openHomes } from "@/components/sections/Homes";

export function ChooseButtons() {
  return (
    <span className="chs-btns">
      <button type="button" className="pill lbl chs-btn is-dark" onClick={openHomes}>View available homes <span aria-hidden>+</span></button>
    </span>
  );
}
