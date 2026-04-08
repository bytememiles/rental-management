const BATH_OPTIONS = [1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5];

function daysAgoISO(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

export const listingsFixture = Array.from({ length: 12 }, (_, i) => {
  const publishedDaysAgo = i * 5;
  const publishedAt = daysAgoISO(publishedDaysAgo);
  const inactive = i >= 9;

  return {
    id: i + 1,
    identifier: `${100 + i}_test_st_apt_${i + 1}`,
    address: `${100 + i} Test St, Apt ${i + 1}, Springfield, IL 62701`,
    beds: 2 + (i % 3),
    baths: BATH_OPTIONS[i % BATH_OPTIONS.length],
    sqft: 800 + i * 100,
    rent_amount: 1200 + i * 100,
    market_rent: 1250 + i * 100,
    marketing_description: `A lovely property at ${100 + i} Test St.`,
    published_at: publishedAt,
    days_on_market: inactive ? 3 : publishedDaysAgo,
    status: (inactive ? "inactive" : "active") as "active" | "inactive",
    unpublished_at: inactive ? daysAgoISO(publishedDaysAgo - 3) : null,
    lease_summary: {
      counts: {
        cancelled: i === 0 ? 1 : 0,
        draft: 0,
        fully_signed: i === 0 ? 1 : 0,
        owner_signed: 0,
        total: i === 0 ? 2 : 0,
      },
      fully_signed_lease:
        i === 0 ? { end_date: "2026-12-31", start_date: "2026-01-01" } : null,
    },
  };
});
