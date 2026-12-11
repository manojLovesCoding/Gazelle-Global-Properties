
import api from "@/lib/axios";

import type {
  PublicPropertyFilters,
  PublicPropertyResponse,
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
