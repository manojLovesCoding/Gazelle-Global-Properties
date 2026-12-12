
import api from "@/lib/axios";

import type {
  PropertyManagementStatus,
  ManagedProperty,
  PropertyManagementFilters,
  PropertyManagementPagination,
  ManagedPropertiesResponse,
  ManagedPropertyDetailsResponse,
  UpdateManagedPropertyInput,
} from "@/types/property-management";

export type AdminPropertyStatus = PropertyManagementStatus;
export type AdminProperty = ManagedProperty;
export type AdminPropertyFilters = PropertyManagementFilters;
export type AdminPropertyPagination = PropertyManagementPagination;
export type AdminPropertiesResponse = ManagedPropertiesResponse;
export type AdminPropertyDetailsResponse = ManagedPropertyDetailsResponse;
export type UpdateAdminPropertyInput = UpdateManagedPropertyInput;

export const getAdminProperties = async (
  filters: AdminPropertyFilters = {},
): Promise<AdminPropertiesResponse> => {
  const response = await api.get<AdminPropertiesResponse>(
    "/properties",
    {
      params: filters,
    },
  );

  return response.data;
};

export const getAdminPropertyById = async (
  id: string,
): Promise<AdminPropertyDetailsResponse> => {
  const response = await api.get<AdminPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}`,
  );

  return response.data;
};

export const updateAdminProperty = async (
  id: string,
  data: UpdateAdminPropertyInput,
): Promise<AdminPropertyDetailsResponse> => {
  const response = await api.patch<AdminPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}`,
    data,
  );

  return response.data;
};

export const updateAdminPropertyStatus = async (
  id: string,
  status: AdminPropertyStatus,
): Promise<AdminPropertyDetailsResponse> => {
  const response = await api.patch<AdminPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}/status`,
    { status },
  );

  return response.data;
};
