import type { profile } from "./portfolio";

type Detail = keyof typeof profile.measurements;
type Point = [x: number, y: number];
type Box = [x: number, y: number, width: number, height: number];
export type PortraitCallout = {
  key: Detail;
  label: Point;
  depth: number;
  region?: Box;
  inset?: Box;
  connector?: { from: Point; to: Point };
};

// Change src and alt to swap the full-length portrait. Reposition the source
// boxes and connectors for the new pose. All positions use the 680 × 700 canvas.
export const detailsPortrait = {
  src: "/images/Syamala-Avatar.svg",
  alt: "Syamala standing in a full-length red dress",
  canvas: { width: 680, height: 700 },
  portrait: [90, -45, 500, 750] as Box,
  portraitDepth: 0.36,
  heightDepth: 0.22,
  heightBracket: "M232 81H222V655H232",
  callouts: [
    { key: "Hair", label: [51, 87], depth: 0.64, region: [300, -20, 42, 62], inset: [51, 113, 132, 103], connector: { from: [180, 54], to: [316, 60] } },
    { key: "Eyes", label: [492, 75], depth: 0.82, region: [310, 35, 75, 30], inset: [492, 101, 140, 86], connector: { from: [492, 101], to: [365, 92] } },
    { key: "Height", label: [45, 291], depth: 0.48, connector: { from: [152, 303], to: [222, 303] } },
    { key: "Waist", label: [486, 245], depth: 1.05, region: [250, 185, 150, 130], inset: [486, 271, 148, 116], connector: { from: [486, 271], to: [407, 257] } },
    { key: "Hips", label: [498, 454], depth: 0.9, region: [233, 260, 200, 120], inset: [498, 480, 147, 110], connector: { from: [498, 480], to: [406, 405] } },
    { key: "Shoe", label: [45, 527], depth: 1.18, region: [355, 599, 83, 77], inset: [45, 553, 132, 115], connector: { from: [177, 668], to: [355, 669] } },
    { key: "Weight", label: [479, 622], depth: 0.72 },
  ] satisfies PortraitCallout[],
};

//   callouts: [
//     { key: "Hair", label: [51, 87], region: [287, 80, 52, 42], inset: [51, 113, 132, 103], line: "M183 113L267 130" },
//     { key: "Eyes", label: [454, 133], region: [290, 135, 51, 21], inset: [454, 159, 133, 83], line: "M345 165L454 159" },
//     { key: "Height", label: [49, 350], line: "M232 137H223V704H232 M183 362H223" },
//     { key: "Waist", label: [444, 299], region: [265 ,260, 75, 120], inset: [444, 325, 143, 109], line: "M362 311L444 325" },
//     { key: "Hips", label: [462, 508], region: [270, 320, 100, 128],inset: [462, 532, 143, 109], line: "M377 452L462 520" },
//     { key: "Shoe", label: [49, 579], region: [350, 650, 65, 70], inset: [49, 605, 128, 112], line: "M177 717L341 714" },
//     { key: "Weight", label: [444, 671] },
//   ] satisfies Callout[],
// };
