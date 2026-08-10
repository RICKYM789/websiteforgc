import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.edveenamakupartistry.co.in",
      lastModified: new Date(),
    },
  ];
}
