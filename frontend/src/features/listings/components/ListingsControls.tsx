import { Box, Button, Grid, HStack, Text } from "@chakra-ui/react";
import { LayoutGrid, List as ListIcon } from "lucide-react";
import type { PagyMeta } from "../../../api/listings";
import { Dropdown } from "../../../components/Dropdown";
import {
  DAYS_ON_MARKET_OPTIONS,
  DENSITY_OPTIONS,
  SORT_OPTIONS,
  STATUS_OPTIONS,
} from "../constants";

export function ListingsControls({
  status,
  daysOnMarket,
  sort,
  density,
  view,
  pagy,
  onChangeStatus,
  onChangeDaysOnMarket,
  onChangeSort,
  onChangeDensity,
  onChangeView,
}: {
  status: string;
  daysOnMarket: string;
  sort: string;
  density: string;
  view: "grid" | "list";
  pagy: PagyMeta;
  onChangeStatus: (next: string) => void;
  onChangeDaysOnMarket: (next: string) => void;
  onChangeSort: (next: string) => void;
  onChangeDensity: (next: string) => void;
  onChangeView: (next: "grid" | "list") => void;
}) {
  return (
    <Grid
      w="full"
      gap="2"
      alignItems="center"
      templateColumns={{
        base: "minmax(0, 1fr)",
        md: "repeat(auto-fit, minmax(240px, 1fr))",
      }}
    >
      <Dropdown
        value={status}
        onChange={onChangeStatus}
        options={STATUS_OPTIONS}
      />
      <Dropdown
        value={daysOnMarket}
        onChange={onChangeDaysOnMarket}
        options={DAYS_ON_MARKET_OPTIONS}
      />
      <Dropdown value={sort} onChange={onChangeSort} options={SORT_OPTIONS} />
      <Dropdown
        value={density}
        onChange={onChangeDensity}
        options={DENSITY_OPTIONS}
      />

      <Box minW="180px">
        <HStack justify="flex-end" gap="1">
          <Button
            size="xs"
            variant={view === "grid" ? "solid" : "subtle"}
            bg={view === "grid" ? "accent.solid" : "whiteAlpha.200"}
            color={view === "grid" ? "accent.contrast" : "white"}
            onClick={() => onChangeView("grid")}
            aria-label="Grid view"
          >
            <LayoutGrid size={14} />
          </Button>
          <Button
            size="xs"
            variant={view === "list" ? "solid" : "subtle"}
            bg={view === "list" ? "accent.solid" : "whiteAlpha.200"}
            color={view === "list" ? "accent.contrast" : "white"}
            onClick={() => onChangeView("list")}
            aria-label="List view"
          >
            <ListIcon size={14} />
          </Button>
        </HStack>
      </Box>

      <Text
        fontSize="xs"
        opacity="0.7"
        gridColumn="1 / -1"
        textAlign={{ base: "left", md: "right" }}
        pt={{ base: "1", md: "0" }}
      >
        {pagy.count} {pagy.count === 1 ? "property" : "properties"}
      </Text>
    </Grid>
  );
}
