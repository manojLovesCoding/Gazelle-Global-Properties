
import api from "@/lib/axios";

interface DashboardStatsResponse {
  success: boolean;
  message: string;
  data: DashboardStats;
}

export interface DashboardStats {
  totalProperties: number;
  activeListings: number;
  totalEnquiries: number;
  teamMembers: number;
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const response = await api.get<DashboardStatsResponse>(
    "/dashboard/stats",
  );

  return response.data.data;
};
