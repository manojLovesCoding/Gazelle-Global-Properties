
import api from "@/lib/axios";

import type {
  PropertyManagementStatus,
  PropertyManagementFilters,
  ManagedPropertiesResponse,
  ManagedPropertyDetailsResponse,
  UpdateManagedPropertyInput,
  ManagedProperty,
} from "@/types/property-management";

export type AgentPropertyStatus = PropertyManagementStatus;
export type AgentPropertyFilters = PropertyManagementFilters;
export type AgentPropertiesResponse = ManagedPropertiesResponse;
export type AgentPropertyDetailsResponse = ManagedPropertyDetailsResponse;
export type UpdateAgentPropertyInput = UpdateManagedPropertyInput;
export type AgentProperty = ManagedProperty;

export const getAgentProperties = async (
  filters: AgentPropertyFilters = {},
): Promise<AgentPropertiesResponse> => {
  const response = await api.get<AgentPropertiesResponse>(
    "/properties",
    {
      params: filters,
    },
  );

  return response.data;
};

export const getAgentPropertyById = async (
  id: string,
): Promise<AgentPropertyDetailsResponse> => {
  const response = await api.get<AgentPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}`,
  );

  return response.data;
};

export const updateAgentProperty = async (
  id: string,
  data: UpdateAgentPropertyInput,
): Promise<AgentPropertyDetailsResponse> => {
  const response = await api.patch<AgentPropertyDetailsResponse>(
    `/properties/${encodeURIComponent(id)}`,
    data,
  );

  return response.data;
};
