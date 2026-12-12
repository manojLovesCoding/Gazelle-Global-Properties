
import api from "@/lib/axios";

import type {
  AssignEnquiryInput,
  EnquiriesResponse,
  EnquiryDetailsResponse,
  EnquiryFilters,
  UpdateEnquiryInput,
} from "@/types/enquiry";

export const getEnquiries = async (
  filters: EnquiryFilters = {},
): Promise<EnquiriesResponse> => {
  const response = await api.get<EnquiriesResponse>(
    "/public/enquiries",
    {
      params: filters,
    },
  );

  return response.data;
};

export const getEnquiryById = async (
  id: string,
): Promise<EnquiryDetailsResponse> => {
  const response = await api.get<EnquiryDetailsResponse>(
    `/public/enquiries/${id}`,
  );

  return response.data;
};

export const updateEnquiry = async (
  id: string,
  data: UpdateEnquiryInput,
): Promise<EnquiryDetailsResponse> => {
  const response = await api.patch<EnquiryDetailsResponse>(
    `/public/enquiries/${id}`,
    data,
  );

  return response.data;
};

export const assignEnquiry = async (
  id: string,
  data: AssignEnquiryInput,
): Promise<EnquiryDetailsResponse> => {
  const response = await api.patch<EnquiryDetailsResponse>(
    `/public/enquiries/${id}/assign`,
    data,
  );

  return response.data;
};
