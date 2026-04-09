import { Badge, HStack, Text } from "@chakra-ui/react";
import type {
  ListingApplication,
  ListingInquiry,
  ListingTour,
} from "@/api/listings";
import type { Column } from "@/components/DataTable";

/** Only renders when the record is hidden — avoids an empty column on most rows. */
function HiddenRowTag({ hiddenAt }: { hiddenAt: string | null }) {
  if (!hiddenAt) return null;
  return (
    <Badge variant="solid" colorPalette="gray" size="sm" flexShrink={0}>
      Hidden
    </Badge>
  );
}

export const INQUIRY_COLUMNS: Column<ListingInquiry>[] = [
  {
    header: "Email",
    accessor: (r) => (
      <HStack gap="2" align="center" flexWrap="wrap">
        <Text as="span">{r.email}</Text>
        <HiddenRowTag hiddenAt={r.hidden_at} />
      </HStack>
    ),
  },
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
  {
    header: "Email",
    accessor: (r) => (
      <HStack gap="2" align="center" flexWrap="wrap">
        <Text as="span">{r.email}</Text>
        <HiddenRowTag hiddenAt={r.hidden_at} />
      </HStack>
    ),
  },
  {
    header: "Date",
    accessor: (r) => new Date(r.tour_at).toLocaleDateString(),
  },
  { header: "Rating (1–5)", accessor: (r) => r.rating ?? "—" },
];

export const APPLICATION_COLUMNS: Column<ListingApplication>[] = [
  {
    header: "Application ID",
    accessor: (r) => (
      <HStack gap="2" align="center" flexWrap="wrap">
        <Text as="span">{r.application_identifier}</Text>
        <HiddenRowTag hiddenAt={r.hidden_at} />
      </HStack>
    ),
  },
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

export function listingTableRowPropsHidden<
  T extends { hidden_at: string | null },
>(row: T) {
  return row.hidden_at ? { bg: "bg.subtle", opacity: 0.92 } : undefined;
}
