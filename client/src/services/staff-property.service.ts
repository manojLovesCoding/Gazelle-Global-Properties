
import api from "@/lib/axios";

import type {
  PropertyManagementStatus,
  PropertyManagementFilters,
  ManagedPropertiesResponse,
  ManagedPropertyDetailsResponse,
  UpdateManagedPropertyInput,
  ManagedProperty,
} from "@/types/property-management";

export type StaffPropertyStatus = PropertyManagementStatus;
export type StaffPropertyFilters = PropertyManagementFilters;
export type StaffPropertiesResponse = ManagedPropertiesResponse;
export type StaffPropertyDetailsResponse = ManagedPropertyDetailsResponse;
export type UpdateStaffPropertyInput = UpdateManagedPropertyInput;
export type StaffProperty = ManagedProperty;

export const getStaffProperties = async (
  filters: StaffPropertyFilters = {},
): Promise<StaffPropertiesResponse> => {
  const response = await api.get<StaffPropertiesResponse>(
    "/properties",
    {
      params: filters,
    },
  );

  return response.data;
};

export const getStaffPropertyById = async (
  id: string,
): Promise<StaffPropertyDetailsResponse> => {
  const response = await api.get<StaffPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}`,
  );

  return response.data;
};

export const updateStaffProperty = async (
  id: string,
  data: UpdateStaffPropertyInput,
): Promise<StaffPropertyDetailsResponse> => {
  const response = await api.patch<StaffPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}`,
    data,
  );

  return response.data;
};

export const updateStaffPropertyStatus = async (
  id: string,
  status: StaffPropertyStatus,
): Promise<StaffPropertyDetailsResponse> => {
  const response = await api.patch<StaffPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}/status`,
    { status },
  );

  return response.data;
};
