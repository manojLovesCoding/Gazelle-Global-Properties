
import api from "@/lib/axios";

import type {
  CreateTeamMemberInput,
  TeamMemberDetailsResponse,
  TeamMemberFilters,
  TeamMembersResponse,
  UpdateTeamMemberInput,
  UpdateTeamMemberStatusInput,
} from "@/types/user-management";

export interface ActiveAgent {
  _id: string;
  name: string;
  email: string;
}

interface ActiveAgentsResponse {
  success: boolean;
  message: string;
  data: {
    agents: ActiveAgent[];
  };
}

export const getActiveAgents = async (): Promise<ActiveAgent[]> => {
  const response = await api.get<ActiveAgentsResponse>(
    "/users/active-agents",
  );

  return response.data.data.agents;
};

export const getTeamMembers = async (
  filters: TeamMemberFilters = {},
): Promise<TeamMembersResponse> => {
  const response = await api.get<TeamMembersResponse>("/users", {
    params: filters,
  });

  return response.data;
};

export const getTeamMemberById = async (
  id: string,
): Promise<TeamMemberDetailsResponse> => {
  const response = await api.get<TeamMemberDetailsResponse>(
    `/users/${id}`,
  );

  return response.data;
};

export const createTeamMember = async (
  data: CreateTeamMemberInput,
): Promise<TeamMemberDetailsResponse> => {
  const response = await api.post<TeamMemberDetailsResponse>(
    "/users",
    data,
  );

  return response.data;
};

export const updateTeamMember = async (
  id: string,
  data: UpdateTeamMemberInput,
): Promise<TeamMemberDetailsResponse> => {
  const response = await api.patch<TeamMemberDetailsResponse>(
    `/users/${id}`,
    data,
  );

  return response.data;
};

export const updateTeamMemberStatus = async (
  id: string,
  data: UpdateTeamMemberStatusInput,
): Promise<TeamMemberDetailsResponse> => {
  const response = await api.patch<TeamMemberDetailsResponse>(
    `/users/${id}/status`,
    data,
  );

  return response.data;
};
