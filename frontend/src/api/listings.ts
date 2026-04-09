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
  location_query?: string;
  page?: number;
  status?: string;
  center_lat?: string | number;
  center_lng?: string | number;
  radius_miles?: string | number;
  // Advanced numeric condition builder (Rails nested params).
  // We serialize these into `filters[<i>][field|op|value]` keys client-side.
  [key: string]: unknown;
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
  hidden_at: string | null;
  id: number;
  inquiry_at: string;
  lease_length: string | null;
  message: string | null;
  source: string;
}

export interface ListingTour {
  email: string;
  hidden_at: string | null;
  id: number;
  rating: number | null;
  tour_at: string;
}

export interface ListingApplication {
  application_identifier: string;
  application_score: number | null;
  emails: string[];
  hidden_at: string | null;
  id: number;
  submitted_at: string;
}

export interface ListingLead {
  email: string;
  stage: "inquiry" | "tour" | "application";
  last_activity_at: string;
  latest_inquiry_at: string | null;
  latest_tour_at: string | null;
  latest_application_at: string | null;
  inquiries_count: number;
  tours_count: number;
  applications_count: number;
}

export interface LeadTimelineItem {
  activity_type: "inquiry" | "tour" | "application";
  activity_id: number;
  occurred_at: string;
  hidden_at: string | null;
  message: string | null;
  source: string | null;
  desired_move_in: string | null;
  lease_length: string | null;
  rating: number | null;
  application_identifier: string | null;
  application_score: number | null;
  submitted_at: string | null;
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
  includeHidden = false,
): Promise<PaginatedResponse<ListingInquiry>> {
  const response = await client.get<PaginatedResponse<ListingInquiry>>(
    `/listings/${listingId}/inquiries`,
    { params: { page, include_hidden: includeHidden } },
  );
  return response.data;
}

export async function fetchListingTours(
  listingId: number,
  page = 1,
  includeHidden = false,
): Promise<PaginatedResponse<ListingTour>> {
  const response = await client.get<PaginatedResponse<ListingTour>>(
    `/listings/${listingId}/tours`,
    { params: { page, include_hidden: includeHidden } },
  );
  return response.data;
}

export async function fetchListingApplications(
  listingId: number,
  page = 1,
  includeHidden = false,
): Promise<PaginatedResponse<ListingApplication>> {
  const response = await client.get<PaginatedResponse<ListingApplication>>(
    `/listings/${listingId}/applications`,
    { params: { page, include_hidden: includeHidden } },
  );
  return response.data;
}

export async function fetchListingLeads(
  listingId: number,
  page = 1,
  includeHidden = false,
): Promise<PaginatedResponse<ListingLead>> {
  const response = await client.get<PaginatedResponse<ListingLead>>(
    `/listings/${listingId}/leads`,
    { params: { page, include_hidden: includeHidden } },
  );
  return response.data;
}

export async function fetchLeadTimeline(
  listingId: number,
  email: string,
  page = 1,
  includeHidden = false,
): Promise<PaginatedResponse<LeadTimelineItem>> {
  const response = await client.get<PaginatedResponse<LeadTimelineItem>>(
    `/listings/${listingId}/leads/${encodeURIComponent(email)}`,
    { params: { page, include_hidden: includeHidden } },
  );
  return response.data;
}

export async function setListingInquiryHidden(
  listingId: number,
  inquiryId: number,
  hidden: boolean,
): Promise<ListingInquiry> {
  const response = await client.patch<ListingInquiry>(
    `/listings/${listingId}/inquiries/${inquiryId}`,
    { hidden },
  );
  return response.data;
}

export async function setListingTourHidden(
  listingId: number,
  tourId: number,
  hidden: boolean,
): Promise<ListingTour> {
  const response = await client.patch<ListingTour>(
    `/listings/${listingId}/tours/${tourId}`,
    { hidden },
  );
  return response.data;
}

export async function setListingApplicationHidden(
  listingId: number,
  applicationId: number,
  hidden: boolean,
): Promise<ListingApplication> {
  const response = await client.patch<ListingApplication>(
    `/listings/${listingId}/applications/${applicationId}`,
    { hidden },
  );
  return response.data;
}
