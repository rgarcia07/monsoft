import LogoLoop from './LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiLaravel } from 'react-icons/si';

const leftLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#61dafb" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org", hoverColor: "#3178c6" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", hoverColor: "#38bdf8" },
];

const rightLogos = [
  { node: <SiLaravel />, title: "Laravel", href: "https://react.dev", hoverColor: "#61dafb" }
];



export default function Spacebar() {
  return (
    <div style={{ height: '200px', position: 'relative', overflow: 'hidden' }}>
      <LogoLoop
          logos={leftLogos}
        speed={40}
        direction="left"
        logoHeight={48}
        gap={56}
        hoverSpeed={0}
        scaleOnHover
        layout="line"
         labels="inline"
        ariaLabel="Technology partners"
      />

      <LogoLoop
         logos={rightLogos}
       speed={40}
        direction="right"
        logoHeight={48}
        gap={56}
        hoverSpeed={0}
        scaleOnHover
        layout="line"
         labels="inline"
        ariaLabel="Technology partners"
      />

      

    </div>
  );
}