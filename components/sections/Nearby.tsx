"use client";
import { useRef, useState } from "react";
import { gsap, useScene } from "@/lib/motion";

const FEATURE_IMAGE = "/images/tower-hero.webp";
const COLLAGE = [
  { src: "/images/sports-turf.webp", label: "Sports turf" },
  { src: "/images/clubhouse-exterior.webp", label: "Clubhouse exterior" },
  { src: "/images/collage-restaurant.webp", label: "Restaurant" },
  { src: "/images/collage-creative-tech.webp", label: "Creative tech room" },
  { src: "/images/squash-court.webp", label: "Squash court" },
  { src: "/images/experience-centre-new.webp", label: "Experience centre" },
  { src: "/images/collage-barbeque.webp", label: "Rooftop barbeque" },
];
const FEATURE = { src: FEATURE_IMAGE, label: "MEMCO Skyline tower" };
const KEYWORDS = [
  { text: "100X Lifestyle", position: "lifestyle", tile: 0 },
  { text: "Shared Spaces", position: "shared", tile: 1 },
  { text: "Single & Twin Urban Units", position: "urban", tile: "feature" },
  { text: "Community Living", position: "community", tile: 5 },
  { text: "Creative Studios", position: "creative", tile: 3 },
  { text: "Rooftop Social Spaces", position: "rooftop", tile: 6 },
] as const;
type Photo = (typeof COLLAGE)[number];
const FACTS = [
  { value: "4", label: "Metro stations", range: "Within 4 km", note: "Singasandra, Hosa Road, Kudlu Gate and Beratena Agrahara." },
  { value: "9", label: "Schools & colleges", range: "Within 9 km", note: "Including Oxford College, Dayananda Sagar University and National Public School." },
  { value: "10", label: "Healthcare options", range: "Within 8.5 km", note: "Clinics and hospitals including Pralaksha, Manipal and Apollo." },
  { value: "4", label: "Work destinations", range: "Within 7 km", note: "Infosys, Bosch, HSBC and Kalyani Magnum Infotech Park." },
  { value: "7", label: "Shopping & leisure", range: "Within 9.5 km", note: "Malls, shops and a cinema for the everyday and the weekend." },
  { value: "3", label: "Neighbourhoods", range: "Within 11 km", note: "HSR Layout, Koramangala and Jaya Nagar." },
];

/* The chosen collage image fills the next scroll scene beneath the headline and cards. */
export function Nearby() {
  const root = useRef<HTMLElement>(null);
  const scene = useRef<gsap.core.Timeline | null>(null);
  const [selected, setSelected] = useState<Photo | null>(null);
  const [overlayOrigin, setOverlayOrigin] = useState(FEATURE.label);

  const selectPhoto = (photo: Photo, tile: HTMLElement) => {
    if (!root.current) return;
    const next = root.current.querySelector<HTMLElement>(".nb-next");
    const gallery = root.current.querySelector<HTMLElement>(".nb-gallery");
    const overlayIsExpanding = next ? Number(gsap.getProperty(next, "opacity")) > 0.01 : false;
    if (next && gallery && !overlayIsExpanding) {
      setOverlayOrigin(photo.label);
      const tileRect = tile.getBoundingClientRect();
      const galleryRect = gallery.getBoundingClientRect();
      gsap.set(next, {
        left: `${((tileRect.left - galleryRect.left) / galleryRect.width) * 100}%`,
        top: `${((tileRect.top - galleryRect.top) / galleryRect.height) * 100}%`,
        width: `${(tileRect.width / galleryRect.width) * 100}%`,
        height: `${(tileRect.height / galleryRect.height) * 100}%`,
        autoAlpha: 0,
      });
      if (selected) scene.current?.invalidate();
    }
    setSelected(photo);
    root.current.dataset.photoSelected = "true";
    root.current.style.setProperty("--nb-selected-photo", `url("${photo.src}")`);
  };

  useScene(root, ({ reduced, mobile }) => {
    if (!root.current) return;
    if (reduced) {
      root.current.dataset.canvasReady = "true";
      root.current.dataset.tone = "light";
      return;
    }

    const q = gsap.utils.selector(root);
    const feature = q(".nb-feature")[0];
    const next = q(".nb-next")[0];
    const shade = q(".nb-shade")[0];
    const gallery = q(".nb-gallery")[0];
    const keywords = q(".nb-keyword") as HTMLElement[];
    const tiles = q(".nb-tile");
    const hint = q(".nb-canvas-hint")[0];
    const marquee = q(".nb-marquee")[0];
    const facts = q(".nb-facts")[0] as HTMLElement;
    const mosaicFeatureRect = mobile
      ? { left: "51%", top: "26.5%", width: "47%", height: "22.5%" }
      : { left: "32%", top: "27%", width: "36%", height: "46%" };
    const mobileMosaicRects = [
      { left: "2%", top: "2%", width: "47%", height: "22.5%" },
      { left: "2%", top: "26.5%", width: "47%", height: "22.5%" },
      { left: "51%", top: "2%", width: "47%", height: "22.5%" },
      { left: "2%", top: "51%", width: "47%", height: "22.5%" },
      { left: "51%", top: "51%", width: "47%", height: "22.5%" },
      { left: "2%", top: "75.5%", width: "47%", height: "22.5%" },
      { left: "51%", top: "75.5%", width: "47%", height: "22.5%" },
    ];
    const desktopMosaicRects = [
      { left: "0%", top: "-3%", width: "30.5%", height: "51%" },
      { left: "0%", top: "50%", width: "30.5%", height: "54%" },
      { left: "32%", top: "-3%", width: "36%", height: "27%" },
      { left: "32%", top: "75%", width: "36%", height: "29%" },
      { left: "69.5%", top: "-3%", width: "30.5%", height: "26%" },
      { left: "69.5%", top: "25%", width: "30.5%", height: "23%" },
      { left: "69.5%", top: "50%", width: "30.5%", height: "54%" },
    ];
    const mobileCanvasRects = [
      { left: "2%", top: "12%", width: "56%", height: "18.5%" },
      { left: "2%", top: "32.5%", width: "38%", height: "18.5%" },
      { left: "60%", top: "12%", width: "38%", height: "18.5%" },
      { left: "2%", top: "53%", width: "56%", height: "18.5%" },
      { left: "60%", top: "53%", width: "38%", height: "18.5%" },
      { left: "2%", top: "73.5%", width: "38%", height: "18.5%" },
      { left: "42%", top: "73.5%", width: "56%", height: "18.5%" },
    ];
    const mobileCanvasFeatureRect = { left: "42%", top: "32.5%", width: "56%", height: "18.5%" };
    const desktopCanvasRects = [
      { left: "9.5%", top: "15.8%", width: "9.9%", height: "14.44%" },
      { left: "21.2%", top: "42.4%", width: "9.9%", height: "14.44%" },
      { left: "45.05%", top: "15.8%", width: "9.9%", height: "14.44%" },
      { left: "29.3%", top: "69%", width: "9.9%", height: "14.44%" },
      { left: "80.6%", top: "15.8%", width: "9.9%", height: "14.44%" },
      { left: "68.9%", top: "42.4%", width: "9.9%", height: "14.44%" },
      { left: "60.8%", top: "69%", width: "9.9%", height: "14.44%" },
    ];
    const desktopCanvasFeatureRect = { left: "45.05%", top: "42.4%", width: "9.9%", height: "14.44%" };

    gsap.set(feature, mobile ? mobileCanvasFeatureRect : desktopCanvasFeatureRect);
    tiles.forEach((tile, index) => gsap.set(tile, (mobile ? mobileCanvasRects : desktopCanvasRects)[index]));
    root.current.dataset.canvasReady = "false";
    (gallery as HTMLElement).inert = true;
    gsap.set(next, { ...mosaicFeatureRect, autoAlpha: 0 });
    gsap.set(shade, { opacity: 0 });
    gsap.set(hint, { autoAlpha: 0 });
    gsap.set(marquee, { yPercent: -50, xPercent: -4, autoAlpha: 0 });

    // Keep each caption on the white canvas beside its photo while there is room.
    // The completed mosaic has no white margins, so captions leave at that point.
    const positionKeywords = (time: number) => {
      const canvas = (gallery as HTMLElement).getBoundingClientRect();
      const imageRects = ([...tiles, feature] as HTMLElement[]).map((tile) => tile.getBoundingClientRect());
      const occupied: { left: number; top: number; right: number; bottom: number }[] = [];
      const gap = mobile ? 1 : Math.max(8, Math.min(16, canvas.width * 0.01));
      const pad = mobile ? 0 : 5;

      keywords.forEach((caption, index) => {
        if (time >= 0.45) {
          caption.style.opacity = "0";
          return;
        }
        const source = KEYWORDS[index].tile === "feature"
          ? (feature as HTMLElement)
          : (tiles[KEYWORDS[index].tile] as HTMLElement);
        const photo = source.getBoundingClientRect();
        const { width, height } = caption.getBoundingClientRect();
        const bottom = photo.bottom - height;
        const candidates = mobile
          ? [
              { left: photo.left, top: photo.bottom + gap },
              { left: photo.right + gap, top: bottom },
              { left: photo.left, top: photo.top - height - gap },
              { left: photo.left - width - gap, top: bottom },
            ]
          : [
              { left: photo.right + gap, top: bottom },
              { left: photo.left - width - gap, top: bottom },
              { left: photo.left, top: photo.bottom + gap },
              { left: photo.left, top: photo.top - height - gap },
            ];
        const spot = candidates.find(({ left, top }) => {
          const rect = { left, top, right: left + width, bottom: top + height };
          if (rect.left < canvas.left + pad || rect.top < canvas.top + pad ||
              rect.right > canvas.right - pad || rect.bottom > canvas.bottom - pad) return false;
          return [...imageRects, ...occupied].every((other) =>
            rect.right + pad <= other.left || rect.left - pad >= other.right ||
            rect.bottom + pad <= other.top || rect.top - pad >= other.bottom,
          );
        });
        caption.style.opacity = spot ? "1" : "0";
        if (spot) {
          caption.style.left = `${spot.left - canvas.left}px`;
          caption.style.top = `${spot.top - canvas.top}px`;
          occupied.push({ left: spot.left, top: spot.top, right: spot.left + width, bottom: spot.top + height });
        }
      });
    };

    const timeline = gsap.timeline({
      onUpdate: () => {
        if (!root.current) return;
        const progress = timeline.progress();
        const featureWidth = Number.parseFloat((feature as HTMLElement).style.width);
        const visibleTile = tiles.find((tile) => tile.getAttribute("data-selected-tile") !== "true") ?? tiles[0];
        const canvasReady = featureWidth >= (mobile ? 45 : 30)
          && Number(gsap.getProperty(visibleTile, "opacity")) > 0.45;
        root.current.dataset.canvasReady = canvasReady ? "true" : "false";
        root.current.dataset.overlayActive = timeline.time() >= 0.86 ? "true" : "false";
        (gallery as HTMLElement).inert = !canvasReady;
        root.current.dataset.tone = progress < 0.66 ? "light" : "dark";
        positionKeywords(timeline.time());
      },
      scrollTrigger: {
        trigger: root.current,
        start: "top top",
        // Settle the mobile photo before the fact cards enter; svh-based offsetTop
        // stays stable as the phone browser chrome expands and contracts.
        end: () => `+=${mobile ? Math.round(facts.offsetTop * 0.96) : window.innerHeight * 3.9}`,
        scrub: 0.65,
        invalidateOnRefresh: true,
      },
    });
    scene.current = timeline;
    const mosaicRects = mobile ? mobileMosaicRects : desktopMosaicRects;
    tiles.forEach((tile, index) => timeline.to(tile, { ...mosaicRects[index], duration: 0.45, ease: "power1.inOut" }, 0));
    timeline.to(feature, { ...mosaicFeatureRect, duration: 0.45, ease: "power1.inOut" }, 0);
    timeline
      .to(hint, { autoAlpha: 1, duration: 0.07, ease: "none" }, 0.44)
      .to(hint, { autoAlpha: 0, duration: 0.08, ease: "none" }, 0.78)
      .to(next, { autoAlpha: 1, duration: 0.06, ease: "none" }, 0.8)
      .fromTo([...tiles, feature], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.18, ease: "none" }, 1.04)
      .to(next, { left: "0%", top: "0%", width: "100%", height: "100%", duration: 0.42, ease: "power1.inOut" }, 0.8)
      .to(marquee, { autoAlpha: 1, duration: 0.05, ease: "none" }, 1.25)
      .to(marquee, { xPercent: -65, duration: 0.74, ease: "none" }, 1.25)
      .to(shade, { opacity: 1, duration: 0.36, ease: "none" }, 1.25);
    positionKeywords(0);

    q(".nb-fact").forEach((card) => {
      gsap.fromTo(card,
        { opacity: 0.35, y: 16 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 95%",
            end: "top 70%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    return () => {
      scene.current = null;
      if (!root.current) return;
      root.current.dataset.tone = "light";
      root.current.dataset.canvasReady = "false";
      root.current.dataset.overlayActive = "false";
      (gallery as HTMLElement).inert = false;
    };
  });

  return (
    <section id="living" ref={root} className="nb" data-tone="light" data-own-reveals aria-label="Living and location">
      <div className="nb-stage">
        <div className="nb-gallery">
          <div className="nb-collage">
            {COLLAGE.map((photo, index) => (
              <button className={`nb-tile nb-tile-${index + 1}`} key={`${photo.src}-${index}`} type="button"
                data-selected-tile={selected?.label === photo.label ? "true" : undefined}
                data-overlay-origin={overlayOrigin === photo.label ? "true" : undefined}
                aria-pressed={selected?.label === photo.label}
                aria-label={`Explore ${photo.label}`} onClick={(event) => selectPhoto(photo, event.currentTarget)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>

          <button className="nb-feature" type="button" aria-label="Explore MEMCO Skyline tower"
            data-selected-tile={!selected || selected.label === FEATURE.label ? "true" : undefined}
            data-overlay-origin={overlayOrigin === FEATURE.label ? "true" : undefined}
            aria-pressed={selected?.label === FEATURE.label}
            onClick={(event) => selectPhoto(FEATURE, event.currentTarget)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={FEATURE_IMAGE} alt="" loading="lazy" />
          </button>

          <div className="nb-keywords" aria-label="Jutaku gallery highlights">
            {KEYWORDS.map((keyword) => (
              <span className={`nb-keyword nb-keyword-${keyword.position} lbl`} key={keyword.position}>{keyword.text}</span>
            ))}
          </div>

          <div className="nb-next" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={selected?.label ?? FEATURE.label} src={selected?.src ?? FEATURE_IMAGE} alt="" />
            <span className="nb-shade" aria-hidden="true" />
          </div>
        </div>

        <p className="nb-canvas-hint lbl">
          {selected ? "Scroll to continue" : "Choose a space to continue"}
        </p>

        <h2 className="nb-marquee disp" aria-label="life built around you.">
          <span aria-hidden="true">life built around you.&nbsp; · &nbsp;life built around you.&nbsp; · &nbsp;life built around you.</span>
        </h2>
      </div>

      <div className="nb-keywords-reduced" aria-label="Jutaku gallery highlights">
        {KEYWORDS.map((keyword) => <span key={keyword.position}>{keyword.text}</span>)}
      </div>

      <ul className="nb-facts" aria-label="Nearby places">
        {FACTS.map((fact) => (
          <li className="nb-fact" key={fact.label}>
            <span className="nb-fact-value disp">{fact.value}</span>
            <span className="nb-fact-label">{fact.label}</span>
            <span className="nb-fact-note lbl">{fact.range}</span>
            <p className="nb-fact-desc">{fact.note}</p>
          </li>
        ))}
      </ul>

    </section>
  );
}
