import { Split } from "@/components/Split";
import { ChooseButtons } from "@/components/sections/ChooseButtons";

/* AIR 00:26: "CHOOSE ——— AN OFFICE" with the two entry buttons in the middle. Both open the homes panel. */
export function ChooseHome() {
  return (
    <section id="choose-home" className="chs" data-tone="light">
      <Split left="CHOOSE" right="A HOME" mid={<ChooseButtons />} />
    </section>
  );
}
