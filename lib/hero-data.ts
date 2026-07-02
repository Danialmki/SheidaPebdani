export const defaultHeadline = "Crafting Interfaces Beyond the Expected";

export const image4Headline = {
  title: "Persian Gardens",
  description:
    "Persian Gardens is an ongoing project inspired by the historical gardens of Iran, their architectural innovation, and symbolic meaning. These gardens function as carefully constructed environments where nature and design coexist, bringing together water, earth, geometry, and vegetation.",
};

export const heroImages = [
  {
    id: 1,
    src: "/Image1.webp",
    alt: "Oil artwork",
    title: "Oil, Land and Water",
    width: 1280,
    height: 960,
    desktopWidth: "min(490px, 46vw)",
    align: "right" as const,
    note: "For this work I explore the environmental and political impact of oil extraction, focusing on 1950s Iran and the role of British industry. My research centers on Abadan, a company town under the Anglo-Iranian Oil Company (AIOC), where oil production shaped both the land and its representation.",
  },
  {
    id: 2,
    src: "/IMG_0830.webp",
    alt: "Land artwork",
    title: "Oil, Land and Water",
    width: 3888,
    height: 2959,
    desktopWidth: "min(392px, 36.8vw)",
    align: "center" as const,
    note: "Abadan was carefully designed to appear modern, clean, and prosperous. Through planned neighborhoods, green spaces, and modern architecture, British authorities constructed an image of progress that concealed the ecological damage and colonial control behind oil extraction.",
  },
  {
    id: 3,
    src: "/image3.webp",
    alt: "Water artwork",
    title: "Oil, Land and Water",
    width: 748,
    height: 1066,
    desktopWidth: "min(337px, 31.6vw)",
    align: "right" as const,
    note: "This work reflects on how aesthetics and design can function as tools of concealment, masking systems of exploitation while presenting an illusion of order and beauty.",
  },
  {
    id: 4,
    src: "/image4.webp",
    alt: "Persian Gardens artwork",
    title: "Persian Gardens",
    width: 4032,
    height: 3024,
    desktopWidth: "min(337px, 31.6vw)",
    align: "center" as const,
    rotation: 90,
    note: "Persian Gardens is an ongoing project inspired by the historical gardens of Iran, their architectural innovation, and symbolic meaning. These gardens function as carefully constructed environments where nature and design coexist, bringing together water, earth, geometry, and vegetation.",
  },
] as const;

export function getPageBackground(hoveredImage: number | null) {
  return hoveredImage === 1
    ? "rgba(177, 202, 224, 1)"
    : hoveredImage === 2
      ? "rgba(201, 210, 202, 1)"
      : hoveredImage === 3
        ? "rgba(188, 193, 154, 1)"
        : hoveredImage === 4
          ? "rgba(99, 144, 207, 1)"
          : "white";
}
