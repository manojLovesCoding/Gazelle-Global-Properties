
import api from "@/lib/axios";

import type {
  PublicPropertyFilters,
  PublicPropertyResponse,
  PublicPropertyDetailsResponse,
} from "@/types/property";

export const getPublicProperties = async (
  filters: PublicPropertyFilters = {},
): Promise<PublicPropertyResponse> => {
  const response = await api.get<PublicPropertyResponse>(
    "/public/properties",
    {
      params: filters,
    },
  );

  return response.data;
};

export const getPublicPropertyBySlug = async (
  slug: string,
): Promise<PublicPropertyDetailsResponse> => {
  const response = await api.get<PublicPropertyDetailsResponse>(
    `/public/properties/${encodeURIComponent(slug)}`,
  );

  return response.data;
};
