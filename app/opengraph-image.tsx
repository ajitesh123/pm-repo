import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "PM Interview Prep: practise product manager interviews with an AI interviewer";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "AI PM mock interviews",
    title: "Crack your PM interviews. Practice with an interviewer that follows up.",
    footer: "Product sense · Metrics · Strategy · Behavioral — powered by ToughTongue AI",
  });
}
