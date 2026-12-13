import { profile } from "../data/portfolio";
export default function DownloadSeal() {
  return (
    <a
      className="seal"
      href={profile.pdf}
      download
      aria-label="Download portfolio PDF"
    >
      <svg viewBox="0 0 110 110" aria-hidden="true">
        <defs>
          <path
            id="sealText"
            d="M55 55m-39 0a39 39 0 1 1 78 0a39 39 0 1 1 -78 0"
          />
        </defs>
        <circle cx="55" cy="55" r="52" />
        <circle cx="55" cy="55" r="31" />
        <text>
          <textPath href="#sealText" textLength="244">
            PORTFOLIO • DOWNLOAD PDF •{" "}
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 2v21m-8-8 8 8 8-8M5 27h22" />
      </svg>
    </a>
  );
}
