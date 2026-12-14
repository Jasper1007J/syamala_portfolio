import type { profile } from "./portfolio";

type Detail = keyof typeof profile.measurements;
type Box = [x: number, y: number, width: number, height: number];
type Callout = {
  key: Detail;
  label: [x: number, y: number];
  line?: string;
  region?: Box;
  inset?: Box;
};

// Change src and alt to swap the full portrait. Use a transparent WebP or PNG
// for the same backdrop-free look. Adjust the callouts to fit the new pose.
// All coordinates are on the 640 × 800 canvas. A region marks a source area
// on the portrait. An inset shows that area enlarged at the specified position.
export const detailsPortrait = {
  src: "/images/Syamala-Avatar.svg",
  alt: "Syamala standing in a full-length red dress",
  canvas: { width: 640, height: 800 },
  portrait: [94, 57, 453, 680] as Box,
  callouts: [
    { key: "Hair", label: [51, 87], region: [287, 80, 52, 42], inset: [51, 113, 132, 103], line: "M183 113L267 130" },
    { key: "Eyes", label: [454, 133], region: [290, 135, 51, 21], inset: [454, 159, 133, 83], line: "M345 165L454 159" },
    { key: "Height", label: [49, 350], line: "M232 137H223V704H232 M183 362H223" },
    { key: "Waist", label: [444, 299], region: [265 ,260, 75, 120], inset: [444, 325, 143, 109], line: "M362 311L444 325" },
    { key: "Hips", label: [462, 508], region: [270, 320, 100, 128],inset: [462, 532, 143, 109], line: "M377 452L462 520" },
    { key: "Shoe", label: [49, 579], region: [350, 650, 65, 70], inset: [49, 605, 128, 112], line: "M177 717L341 714" },
    { key: "Weight", label: [444, 671] },
  ] satisfies Callout[],
};
