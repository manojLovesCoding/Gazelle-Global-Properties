
export type TeamMemberRole = "staff" | "agent";

export type TeamMemberStatus = "active" | "inactive";

// Used by individual team member details and create/update responses.
export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: TeamMemberRole;
  phone?: string;
  avatar?: string;
  isActive: boolean;
  lastLoginAt?: string | null;
  createdAt: string;
  updatedAt?: string;
}

// The GET /api/users list endpoint returns raw MongoDB documents
// using .lean(), so the identifier is _id rather than id.
export interface TeamMemberListItem extends Omit<TeamMember, "id"> {
  _id: string;
}

export interface TeamMemberPagination {
  currentPage: number;
  limit: number;
  totalUsers: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface TeamMembersResponse {
  success: boolean;
  message: string;
  data: {
    users: TeamMemberListItem[];
    pagination: TeamMemberPagination;
  };
}

export interface TeamMemberDetailsResponse {
  success: boolean;
  message: string;
  data: {
    user: TeamMember;
  };
}

export interface CreateTeamMemberInput {
  name: string;
  email: string;
  password: string;
  role: TeamMemberRole;
  phone?: string;
}

export interface UpdateTeamMemberInput {
  name?: string;
  email?: string;
  phone?: string | null;
  avatar?: string | null;
}

export interface UpdateTeamMemberStatusInput {
  isActive: boolean;
}

export interface TeamMemberFilters {
  page?: number;
  limit?: number;
  search?: string;
  role?: TeamMemberRole;
  status?: TeamMemberStatus;
}
