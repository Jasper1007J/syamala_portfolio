import Image from "next/image";
import { instagram, profile as p, photos } from "../data/portfolio";
export default function ContactSection() {
  return (
    <>
      <div className="rule">
        <span>04 / Contact</span>
        <a href="#top">Back to top ↑</a>
      </div>
      <a className="eyebrow" href={instagram}>
        @{p.instagram}
      </a>
      <h2>
        {p.first} {p.last}
      </h2>
      <address>
        <a href={"mailto:" + p.email}>{p.email}</a>
        <a href={"tel:" + p.phone.replace(/[^+0-9]/g, "")}>{p.phone}</a>
      </address>
      <Image
        width={576}
        height={1024}
        src="/images/06-Syamala-Red-Smile.svg"
        loading="lazy"
        alt={photos[6].alt}
      />
    </>
  );
}
