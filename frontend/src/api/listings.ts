import { client } from "./client";

export interface LeaseSummary {
  counts: {
    cancelled: number;
    draft: number;
    fully_signed: number;
    owner_signed: number;
    total: number;
  };
  fully_signed_lease: {
    end_date: string;
    start_date: string;
  } | null;
}

export interface Listing {
  address: string;
  baths: number;
  beds: number;
  days_on_market: number;
  id: number;
  identifier: string;
  market_rent: number;
  marketing_description: string;
  published_at: string;
  rent_amount: number;
  sqft: number;
  status: "active" | "inactive";
  unpublished_at: string | null;
}

export interface ListingDetail extends Listing {
  lease_summary: LeaseSummary;
}

export interface ListingFilters {
  days_on_market?: string;
  page?: number;
  status?: string;
}

export interface PagyMeta {
  count: number;
  page: number;
  pages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagy: PagyMeta;
}

export interface ListingInquiry {
  desired_move_in: string | null;
  email: string;
  has_cats: boolean;
  has_dogs: boolean;
  id: number;
  inquiry_at: string;
  lease_length: string | null;
  message: string | null;
  source: string;
}

export interface ListingTour {
  email: string;
  id: number;
  rating: number | null;
  tour_at: string;
}

export interface ListingApplication {
  application_identifier: string;
  application_score: number | null;
  emails: string[];
  id: number;
  submitted_at: string;
}

export async function fetchListings(
  filters?: ListingFilters,
): Promise<PaginatedResponse<Listing>> {
  const response = await client.get<PaginatedResponse<Listing>>("/listings", {
    params: filters,
  });
  return response.data;
}

export async function fetchListing(id: number): Promise<ListingDetail> {
  const response = await client.get<ListingDetail>(`/listings/${id}`);
  return response.data;
}

export async function fetchListingInquiries(
  listingId: number,
  page = 1,
): Promise<PaginatedResponse<ListingInquiry>> {
  const response = await client.get<PaginatedResponse<ListingInquiry>>(
    `/listings/${listingId}/inquiries`,
    { params: { page } },
  );
  return response.data;
}

export async function fetchListingTours(
  listingId: number,
  page = 1,
): Promise<PaginatedResponse<ListingTour>> {
  const response = await client.get<PaginatedResponse<ListingTour>>(
    `/listings/${listingId}/tours`,
    { params: { page } },
  );
  return response.data;
}

export async function fetchListingApplications(
  listingId: number,
  page = 1,
): Promise<PaginatedResponse<ListingApplication>> {
  const response = await client.get<PaginatedResponse<ListingApplication>>(
    `/listings/${listingId}/applications`,
    { params: { page } },
  );
  return response.data;
}
