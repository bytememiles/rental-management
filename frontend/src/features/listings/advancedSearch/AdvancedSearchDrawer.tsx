import {
  Box,
  Button,
  Grid,
  HStack,
  IconButton,
  Input,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Plus, X } from "lucide-react";
import type { ChangeEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Dropdown } from "../../../components/Dropdown";
import { useDismissableLayer } from "../../../hooks/useDismissableLayer";
import { getBrowserLocation, isFiniteNumberString } from "../../../utils/geo";
import type {
  ListingAdvancedFilterCondition,
  ListingsAdvancedSearchState,
} from "./types";

const FIELD_OPTIONS = [
  { label: "Beds", value: "beds" },
  { label: "Baths", value: "baths" },
  { label: "Sqft", value: "sqft" },
  { label: "Rent", value: "rent_amount" },
] satisfies { label: string; value: ListingAdvancedFilterCondition["field"] }[];

const OP_OPTIONS = [
  { label: "=", value: "eq" },
  { label: "≥", value: "gte" },
  { label: "≤", value: "lte" },
] satisfies { label: string; value: ListingAdvancedFilterCondition["op"] }[];

function newCondition(): ListingAdvancedFilterCondition {
  return { field: "", op: "", value: "" };
}

export function AdvancedSearchDrawer({
  open,
  state,
  onChange,
  onApply,
  onClear,
  onClose,
}: {
  open: boolean;
  state: ListingsAdvancedSearchState;
  onChange: (next: ListingsAdvancedSearchState) => void;
  onApply: () => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(open);

  useDismissableLayer({
    open: visible,
    rootRef,
    onDismiss: onClose,
  });

  const canApplyRadius = useMemo(() => {
    if (!state.location.useRadius) return true;
    return (
      isFiniteNumberString(state.location.centerLat) &&
      isFiniteNumberString(state.location.centerLng) &&
      isFiniteNumberString(state.location.radiusMiles)
    );
  }, [state.location]);

  const displayedConditions = useMemo(() => {
    return state.conditions.length > 0 ? state.conditions : [newCondition()];
  }, [state.conditions]);

  useEffect(() => {
    if (open) {
      setMounted(true);
      // Next tick so transitions apply reliably.
      const id = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(id);
    }

    // Play exit animation, then unmount.
    setVisible(false);
    const id = window.setTimeout(() => setMounted(false), 180);
    return () => window.clearTimeout(id);
  }, [open]);

  if (!mounted) return null;

  return (
    <>
      {/* Backdrop */}
      <Box
        position="fixed"
        inset="0"
        bg="blackAlpha.500"
        zIndex="20"
        opacity={visible ? 1 : 0}
        transition="opacity 180ms ease"
        pointerEvents={visible ? "auto" : "none"}
        onClick={onClose}
      />

      {/* Panel */}
      <Box
        ref={rootRef}
        position="fixed"
        top="0"
        right="0"
        bottom="0"
        w={{ base: "100%", md: "520px" }}
        bg="bg"
        zIndex="21"
        borderLeftWidth={{ base: "0", md: "1px" }}
        borderColor="border"
        boxShadow="xl"
        display="flex"
        flexDirection="column"
        transform={visible ? "translateX(0)" : "translateX(12px)"}
        opacity={visible ? 1 : 0}
        transition="transform 180ms ease, opacity 180ms ease"
        pointerEvents={visible ? "auto" : "none"}
      >
        <HStack
          justify="space-between"
          p="4"
          borderBottomWidth="1px"
          borderColor="border"
        >
          <Text fontWeight="semibold">Advanced search</Text>
          <Button
            size="sm"
            variant="ghost"
            onClick={onClose}
            aria-label="Close advanced search"
          >
            <X size={18} />
          </Button>
        </HStack>

        <VStack align="stretch" gap="6" p="4" overflowY="auto">
          {/* Conditions */}
          <VStack align="stretch" gap="3">
            <HStack justify="space-between">
              <Text fontSize="sm" fontWeight="semibold">
                Conditions
              </Text>
              <Button
                size="xs"
                variant="outline"
                onClick={() =>
                  onChange({
                    ...state,
                    conditions: [...state.conditions, newCondition()],
                  })
                }
              >
                <Plus size={14} />
                Add condition
              </Button>
            </HStack>

            {state.conditions.length === 0 && (
              <Text fontSize="sm" color="fg.muted">
                Start with a condition, or add more to narrow results.
              </Text>
            )}

            {displayedConditions.map((c, idx) => (
              <Grid
                key={String(idx)}
                gap="2"
                alignItems="center"
                templateColumns="minmax(140px, 1fr) minmax(110px, 0.6fr) minmax(140px, 1fr) auto"
              >
                <Box minW="0">
                  <Dropdown
                    value={c.field}
                    onChange={(next) => {
                      const nextConditions = displayedConditions.slice();
                      nextConditions[idx] = {
                        ...c,
                        field: next as ListingAdvancedFilterCondition["field"],
                      };
                      onChange({ ...state, conditions: nextConditions });
                    }}
                    options={FIELD_OPTIONS}
                    minWidth="0px"
                    tone="onLight"
                    placeholder="Term"
                    size="sm"
                  />
                </Box>
                <Box minW="0">
                  <Dropdown
                    value={c.op}
                    onChange={(next) => {
                      const nextConditions = displayedConditions.slice();
                      nextConditions[idx] = {
                        ...c,
                        op: next as ListingAdvancedFilterCondition["op"],
                      };
                      onChange({ ...state, conditions: nextConditions });
                    }}
                    options={OP_OPTIONS}
                    minWidth="0px"
                    tone="onLight"
                    placeholder="Condition"
                    size="sm"
                  />
                </Box>
                <Input
                  size="sm"
                  placeholder="Value"
                  value={c.value}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    const nextConditions = displayedConditions.slice();
                    nextConditions[idx] = { ...c, value: e.target.value };
                    onChange({ ...state, conditions: nextConditions });
                  }}
                />
                <IconButton
                  aria-label="Remove condition"
                  title="Remove condition"
                  size="sm"
                  variant="ghost"
                  w="40px"
                  h="40px"
                  minW="40px"
                  bg="transparent"
                  borderWidth="0px"
                  _hover={{ bg: "accent.subtle", color: "accent.fg" }}
                  _active={{ bg: "accent.emphasized", color: "accent.fg" }}
                  onClick={() => {
                    const nextConditions = displayedConditions.filter(
                      (_, i) => i !== idx,
                    );
                    onChange({ ...state, conditions: nextConditions });
                  }}
                >
                  <X size={16} />
                </IconButton>
              </Grid>
            ))}
          </VStack>

          {/* Location */}
          <VStack align="stretch" gap="3">
            <Text fontSize="sm" fontWeight="semibold">
              Location
            </Text>
            <Box position="relative">
              <Input
                size="sm"
                placeholder="City, state (e.g. Austin, TX)"
                value={state.location.locationQuery}
                pr={state.location.locationQuery ? "10" : undefined}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  onChange({
                    ...state,
                    location: {
                      ...state.location,
                      locationQuery: e.target.value,
                    },
                  })
                }
              />
              {state.location.locationQuery.trim() !== "" && (
                <IconButton
                  aria-label="Clear location"
                  title="Clear location"
                  size="xs"
                  variant="ghost"
                  position="absolute"
                  top="50%"
                  transform="translateY(-50%)"
                  right="0.5"
                  onClick={() =>
                    onChange({
                      ...state,
                      location: {
                        ...state.location,
                        locationQuery: "",
                      },
                    })
                  }
                >
                  <X size={14} />
                </IconButton>
              )}
            </Box>

            <HStack justify="space-between" align="center">
              <Text fontSize="sm" color="fg.muted">
                Search within a radius
              </Text>
              <Button
                size="xs"
                variant={state.location.useRadius ? "solid" : "outline"}
                onClick={() =>
                  onChange({
                    ...state,
                    location: {
                      ...state.location,
                      useRadius: !state.location.useRadius,
                    },
                  })
                }
              >
                {state.location.useRadius ? "On" : "Off"}
              </Button>
            </HStack>

            {state.location.useRadius && (
              <VStack align="stretch" gap="2">
                <HStack gap="2">
                  <Input
                    size="sm"
                    placeholder="Radius (miles)"
                    value={state.location.radiusMiles}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      onChange({
                        ...state,
                        location: {
                          ...state.location,
                          radiusMiles: e.target.value,
                        },
                      })
                    }
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={geoLoading}
                    onClick={async () => {
                      setGeoError(null);
                      setGeoLoading(true);
                      try {
                        const p = await getBrowserLocation();
                        onChange({
                          ...state,
                          location: {
                            ...state.location,
                            centerLat: String(p.lat),
                            centerLng: String(p.lng),
                          },
                        });
                      } catch (e) {
                        setGeoError(
                          e instanceof Error
                            ? e.message
                            : "Unable to get location.",
                        );
                      } finally {
                        setGeoLoading(false);
                      }
                    }}
                  >
                    {geoLoading ? "Locating…" : "Use my location"}
                  </Button>
                </HStack>

                <HStack gap="2">
                  <Input
                    size="sm"
                    placeholder="Center lat"
                    value={state.location.centerLat}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      onChange({
                        ...state,
                        location: {
                          ...state.location,
                          centerLat: e.target.value,
                        },
                      })
                    }
                  />
                  <Input
                    size="sm"
                    placeholder="Center lng"
                    value={state.location.centerLng}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      onChange({
                        ...state,
                        location: {
                          ...state.location,
                          centerLng: e.target.value,
                        },
                      })
                    }
                  />
                </HStack>

                {!canApplyRadius && (
                  <Text fontSize="xs" color="red.300">
                    Radius search needs center lat/lng and radius miles.
                  </Text>
                )}
                {geoError && (
                  <Text fontSize="xs" color="red.300">
                    {geoError}
                  </Text>
                )}
              </VStack>
            )}
          </VStack>
        </VStack>

        {/* Footer */}
        <HStack
          p="4"
          borderTopWidth="1px"
          borderColor="border"
          justify="space-between"
        >
          <Button size="sm" variant="outline" onClick={onClear}>
            Clear
          </Button>
          <HStack>
            <Button size="sm" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button
              size="sm"
              variant="solid"
              disabled={!canApplyRadius}
              onClick={onApply}
            >
              Apply
            </Button>
          </HStack>
        </HStack>
      </Box>
    </>
  );
}
