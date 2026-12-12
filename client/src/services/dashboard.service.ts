
import api from "@/lib/axios";

interface PropertyStatsResponse {
  success: boolean;
  data: {
    pagination: {
      totalProperties: number;
    };
  };
}

interface EnquiryStatsResponse {
  success: boolean;
  data: {
    pagination: {
      total: number;
    };
  };
}

interface UserStatsResponse {
  success: boolean;
  data: {
    pagination: {
      totalUsers: number;
    };
  };
}

export interface DashboardStats {
  totalProperties: number;
  activeListings: number;
  totalEnquiries: number;
  teamMembers: number;
}

export const getDashboardStats = async (
  includeTeamMembers = true,
): Promise<DashboardStats> => {
  const [
    propertiesResponse,
    publishedPropertiesResponse,
    enquiriesResponse,
    usersResponse,
  ] = await Promise.all([
    api.get<PropertyStatsResponse>(
      "/properties?page=1&limit=1",
    ),

    api.get<PropertyStatsResponse>(
      "/properties?status=published&page=1&limit=1",
    ),

    api.get<EnquiryStatsResponse>(
      "/public/enquiries?page=1&limit=1",
    ),

    includeTeamMembers
      ? api.get<UserStatsResponse>("/users?page=1&limit=1")
      : Promise.resolve(null),
  ]);

  return {
    totalProperties:
      propertiesResponse.data.data.pagination.totalProperties,

    activeListings:
      publishedPropertiesResponse.data.data.pagination.totalProperties,

    totalEnquiries:
      enquiriesResponse.data.data.pagination.total,

    teamMembers:
      usersResponse?.data.data.pagination.totalUsers ?? 0,
  };
};
