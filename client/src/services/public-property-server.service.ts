
import type {
  Property,
  PublicPropertyDetailsResponse,
} from "@/types/property";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000/api"
).replace(/\/+$/, "");

export const getPublicPropertyBySlugServer = async (
  slug: string,
): Promise<Property | null> => {
  const response = await fetch(
    `${API_BASE_URL}/public/properties/${encodeURIComponent(slug)}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Unable to fetch property details. Status: ${response.status}`,
    );
  }

  const result =
    (await response.json()) as PublicPropertyDetailsResponse;

  return result.data.property;
};
