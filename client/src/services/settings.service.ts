
import api from "@/lib/axios";

import type {
  PublicSettingsApiResponse,
  SettingsApiResponse,
  UpdateSettingsInput,
} from "@/types/settings";

export const getSettings = async (): Promise<SettingsApiResponse> => {
  const response = await api.get<SettingsApiResponse>("/settings");

  return response.data;
};

export const updateSettings = async (
  data: UpdateSettingsInput,
): Promise<SettingsApiResponse> => {
  const response = await api.patch<SettingsApiResponse>(
    "/settings",
    data,
  );

  return response.data;
};

export const getPublicSettings =
  async (): Promise<PublicSettingsApiResponse> => {
    const response =
      await api.get<PublicSettingsApiResponse>(
        "/public/settings",
      );

    return response.data;
  };
