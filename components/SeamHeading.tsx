import Reveal from "./Reveal";

// A two-line headline across two colour planes. The seam runs between the lines, so each line keeps one solid colour.
type Props = { from: "dark" | "light"; lines: [string, string]; second?: string };

export default function SeamHeading({ from, lines, second }: Props) {
  const dark = "bg-aubergine text-ivory";
  const light = "bg-ivory text-aubergine";
  const [top, bottom] = from === "dark" ? [dark, light] : [light, dark];

  return (
    <h2 className="font-display text-[clamp(2.75rem,11.5vw,8.5rem)] font-extrabold leading-none tracking-[-0.045em]">
      <span className={`block px-5 pt-[0.45em] md:px-10 ${top}`}>
        <span className="relative z-20 block">
          <Reveal>{lines[0]} </Reveal>
        </span>
      </span>
      <span className={`block px-5 pt-[0.08em] md:px-10 ${bottom}`}>
        <span className={`relative z-20 block ${second ?? ""}`}>
          <Reveal delay={0.1}>{lines[1]}</Reveal>
        </span>
      </span>
    </h2>
  );
}