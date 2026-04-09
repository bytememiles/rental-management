import { Text } from "@chakra-ui/react";
import type {
  ListingApplication,
  ListingInquiry,
  ListingTour,
} from "../../api/listings";
import type { Column } from "../../components/DataTable";

export const INQUIRY_COLUMNS: Column<ListingInquiry>[] = [
  { header: "Email", accessor: (r) => r.email },
  {
    header: "Date",
    accessor: (r) =>
      new Date(r.inquiry_at).toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
  },
  { header: "Source", accessor: (r) => r.source },
  { header: "Move-in", accessor: (r) => r.desired_move_in ?? "—" },
  { header: "Lease", accessor: (r) => r.lease_length ?? "—" },
];

export const TOUR_COLUMNS: Column<ListingTour>[] = [
  { header: "Email", accessor: (r) => r.email },
  {
    header: "Date",
    accessor: (r) => new Date(r.tour_at).toLocaleDateString(),
  },
  { header: "Rating (1–5)", accessor: (r) => r.rating ?? "—" },
];

export const APPLICATION_COLUMNS: Column<ListingApplication>[] = [
  { header: "Application ID", accessor: (r) => r.application_identifier },
  {
    header: "Applicant Emails",
    accessor: (r) => (
      <Text whiteSpace="normal">
        {r.emails.map((email, i) => (
          <span key={email}>
            {email}
            {i < r.emails.length - 1 && <br />}
          </span>
        ))}
      </Text>
    ),
  },
  {
    header: "Submitted",
    accessor: (r) => new Date(r.submitted_at).toLocaleDateString(),
  },
  { header: "Score", accessor: (r) => r.application_score ?? "—" },
];
