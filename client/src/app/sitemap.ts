
import type { MetadataRoute } from "next";

import type { PublicPropertyResponse } from "@/types/property";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000/api"
).replace(/\/+$/, "");

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000"
).replace(/\/+$/, "");

async function getAllPublishedProperties() {
  const properties: PublicPropertyResponse["data"]["properties"] = [];

  const limit = 50;
  let page = 1;
  let totalPages = 1;

  do {
    const response = await fetch(
      `${API_BASE_URL}/public/properties?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      },
    );

    if (!response.ok) {
      throw new Error(
        `Unable to fetch sitemap properties. Status: ${response.status}`,
      );
    }

    const result =
      (await response.json()) as PublicPropertyResponse;

    properties.push(...result.data.properties);

    totalPages = result.data.pagination.totalPages;
    page += 1;
  } while (page <= totalPages);

  return properties;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await getAllPublishedProperties();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/properties`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/services`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-and-conditions`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const propertyPages: MetadataRoute.Sitemap = properties.map(
    (property) => ({
      url: `${SITE_URL}/properties/${property.slug}`,
      lastModified: property.publishedAt
        ? new Date(property.publishedAt)
        : property.createdAt
          ? new Date(property.createdAt)
          : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    }),
  );

  return [...staticPages, ...propertyPages];
}
