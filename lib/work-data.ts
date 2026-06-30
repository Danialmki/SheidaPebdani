import type { StaticImageData } from "next/image";
import img0659 from "@/app/art/IMG_0659 2.jpeg";
import img0763 from "@/app/art/IMG_0763.jpeg";
import img0764 from "@/app/art/IMG_0764.jpeg";
import img0766 from "@/app/art/IMG_0766.jpeg";
import img0769 from "@/app/art/IMG_0769.jpeg";
import img0770 from "@/app/art/IMG_0770.jpeg";
import img0771 from "@/app/art/IMG_0771.jpeg";
import img0772 from "@/app/art/IMG_0772.jpeg";
import img0773 from "@/app/art/IMG_0773.jpeg";
import img0775 from "@/app/art/IMG_0775.jpeg";
import img0807 from "@/app/art/IMG_0807.jpeg";

type WorkImage = {
  src: string | StaticImageData;
  alt: string;
};

type ArtworkDescription = {
  title: string;
  medium: string;
  paragraphs: string[];
};

const oilWaterLandImages: WorkImage[] = [
  { src: img0807, alt: "Oil, Land, and Water — IMG_0807" },
  { src: img0775, alt: "Oil, Land, and Water — IMG_0775" },
  { src: img0659, alt: "Oil, Land, and Water — IMG_0659" },
  { src: img0763, alt: "Oil, Land, and Water — IMG_0763" },
  { src: img0764, alt: "Oil, Land, and Water — IMG_0764" },
  { src: img0766, alt: "Oil, Land, and Water — IMG_0766" },
];

const oilWaterLandDescription: ArtworkDescription = {
  title: "Oil, Land, and Water (2026)",
  medium: "Medium: Ink and glue on paper",
  paragraphs: [
    "For this work I explore the environmental and political impact of oil extraction, focusing on 1950s Iran and the role of British industry. My research centers on Abadan, a company town under the Anglo-Iranian Oil Company (AIOC), where oil production shaped both the land and its representation.",
    "Abadan was carefully designed to appear modern, clean, and prosperous. Through planned neighborhoods, green spaces, and modern architecture, British authorities constructed an image of progress that concealed the ecological damage and colonial control behind oil extraction.",
    "This work reflects on how aesthetics and design can function as tools of concealment, masking systems of exploitation while presenting an illusion of order and beauty.",
  ],
};

const persianGardensImages: WorkImage[] = [
  { src: img0770, alt: "Persian Gardens — IMG_0770" },
  { src: img0771, alt: "Persian Gardens — IMG_0771" },
  { src: img0772, alt: "Persian Gardens — IMG_0772" },
  { src: img0773, alt: "Persian Gardens — IMG_0773" },
  { src: img0769, alt: "Persian Gardens — IMG_0769" },
];

const persianGardensDescription: ArtworkDescription = {
  title: "Persian Gardens (2025)",
  medium: "Medium: Ink on paper",
  paragraphs: [
    "Persian Gardens is an ongoing project inspired by the historical gardens of Iran, their architectural innovation, and symbolic meaning. These gardens function as carefully constructed environments where nature and design coexist, bringing together water, earth, geometry, and vegetation.",
    "Drawing on Michel Foucault’s concept of heterotopia, the Persian garden can be understood as a “space within a space” — a real site that reflects an ideal world. It gathers multiple spatial and symbolic layers into one place, merging wilderness with order, and the natural with the constructed.",
    "Through this project, I explore the Persian garden as both a physical structure and a conceptual model; one that holds tension between reality and imagination, control and harmony.",
  ],
};

export type ArtworkId = 1 | 2;

type Artwork = {
  id: ArtworkId;
  title: string;
  backgroundColor: string;
  images: WorkImage[];
  description?: ArtworkDescription;
};

export const artworks: Artwork[] = [
  {
    id: 1,
    title: "Oil, Land, and Water",
    backgroundColor: "rgba(177, 202, 224, 1)",
    images: oilWaterLandImages,
    description: oilWaterLandDescription,
  },
  {
    id: 2,
    title: "Persian Gardens",
    backgroundColor: "rgba(201, 210, 202, 1)",
    images: persianGardensImages,
    description: persianGardensDescription,
  },
];

export function getWorkPageBackground(activeArtworkId: ArtworkId | null) {
  if (!activeArtworkId) return "white";

  const artwork = artworks.find((item) => item.id === activeArtworkId);
  return artwork?.backgroundColor ?? "white";
}

export function parseArtworkId(value: string | null): ArtworkId | null {
  if (value === "1" || value === "2") return Number(value) as ArtworkId;
  return null;
}

export function getArtworkIdForHeroImage(heroImageId: number): ArtworkId | null {
  if (heroImageId >= 1 && heroImageId <= 3) return 1;
  if (heroImageId === 4) return 2;
  return null;
}

export function getWorkHrefForHeroImage(heroImageId: number): string {
  const artworkId = getArtworkIdForHeroImage(heroImageId);
  if (!artworkId) return "/work";
  return `/work?artwork=${artworkId}`;
}
