export type DropdownOption = { label: string; value: string };

export const STATUS_OPTIONS = [
  { label: "Status: All", value: "" },
  { label: "Status: On Market", value: "active" },
  { label: "Status: Off Market", value: "inactive" },
] satisfies DropdownOption[];

export const DAYS_ON_MARKET_OPTIONS = [
  { label: "Days on Market: Any", value: "" },
  { label: "Days on Market: 0–15", value: "0-15" },
  { label: "Days on Market: 16–30", value: "16-30" },
  { label: "Days on Market: 31–45", value: "31-45" },
  { label: "Days on Market: 45+", value: "45+" },
] satisfies DropdownOption[];

export const SORT_OPTIONS: DropdownOption[] = [
  { label: "Sort: Default", value: "" },
  { label: "Sort: Days on market (high)", value: "days_on_market_desc" },
  { label: "Sort: Days on market (low)", value: "days_on_market_asc" },
  { label: "Sort: Rent (high)", value: "rent_desc" },
  { label: "Sort: Rent (low)", value: "rent_asc" },
];

export const DENSITY_OPTIONS: DropdownOption[] = [
  { label: "Density: Default", value: "" },
  { label: "Density: Comfortable", value: "comfortable" },
  { label: "Density: Compact", value: "compact" },
];
