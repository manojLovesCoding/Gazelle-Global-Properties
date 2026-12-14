import api from "@/lib/axios";

import type {
  AssignEnquiryInput,
  EnquiriesResponse,
  EnquiryDetailsResponse,
  EnquiryFilters,
  UpdateEnquiryInput,
} from "@/types/enquiry";

export interface CreateGeneralEnquiryInput {
  customerName: string;
  email: string;
  phone: string;
  message: string;
}

export const createGeneralEnquiry = async (
  data: CreateGeneralEnquiryInput,
): Promise<EnquiryDetailsResponse> => {
  const response = await api.post<EnquiryDetailsResponse>("/public/enquiries", {
    ...data,
    purpose: "general",
  });

  return response.data;
};

export const getEnquiries = async (
  filters: EnquiryFilters = {},
): Promise<EnquiriesResponse> => {
  const response = await api.get<EnquiriesResponse>("/public/enquiries", {
    params: filters,
  });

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
