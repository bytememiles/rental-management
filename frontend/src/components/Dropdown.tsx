import { Box, Button, Text } from "@chakra-ui/react";
import { ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { useDismissableLayer } from "@/hooks/useDismissableLayer";
import type { DropdownOption } from "@/types/dropdown";

export type { DropdownOption };

export type DropdownTone = "onDark" | "onLight";
export type DropdownSize = "xs" | "sm";

export function Dropdown({
  value,
  onChange,
  options,
  minWidth = "240px",
  tone = "onDark",
  placeholder,
  size = "xs",
}: {
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  minWidth?: string;
  tone?: DropdownTone;
  placeholder?: string;
  size?: DropdownSize;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useDismissableLayer({
    open,
    rootRef,
    onDismiss: () => setOpen(false),
  });

  const isOnLight = tone === "onLight";
  const showPlaceholder = placeholder != null && value === "";

  return (
    <Box ref={rootRef} minW={minWidth} position="relative">
      <Button
        size={size}
        width="full"
        justifyContent="space-between"
        variant="subtle"
        bg={isOnLight ? "bg.subtle" : "whiteAlpha.200"}
        color={isOnLight ? "fg" : "accent.contrast"}
        borderWidth={isOnLight ? "1px" : "0px"}
        borderColor={isOnLight ? "border" : "transparent"}
        _hover={{ bg: isOnLight ? "accent.subtle" : "whiteAlpha.300" }}
        _active={{ bg: isOnLight ? "accent.emphasized" : "whiteAlpha.300" }}
        fontWeight="medium"
        borderRadius="lg"
        onClick={() => setOpen((v: boolean) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Text
          fontSize={size === "sm" ? "sm" : "xs"}
          truncate
          opacity={showPlaceholder ? 0.7 : 1}
        >
          {showPlaceholder ? placeholder : selected?.label}
        </Text>
        <ChevronRight
          size={16}
          style={{
            transform: open ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 150ms ease",
          }}
        />
      </Button>

      {open && (
        <Box
          role="listbox"
          position="absolute"
          top="calc(100% + 8px)"
          left="0"
          right="0"
          zIndex="20"
          borderRadius="lg"
          borderWidth="1px"
          borderColor={isOnLight ? "border" : "whiteAlpha.300"}
          bg={isOnLight ? "bg" : "lake.900"}
          overflow="hidden"
          boxShadow="lg"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <Box
                key={opt.value || opt.label}
                role="option"
                aria-selected={isSelected}
                px="3"
                py="2"
                fontSize="xs"
                cursor="pointer"
                bg={
                  isSelected
                    ? isOnLight
                      ? "accent.emphasized"
                      : "lake.700"
                    : "transparent"
                }
                color={isOnLight ? "fg" : "white"}
                _hover={{
                  bg: isSelected
                    ? isOnLight
                      ? "accent.emphasized"
                      : "lake.700"
                    : isOnLight
                      ? "accent.subtle"
                      : "lake.800",
                }}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                {opt.label}
              </Box>
            );
          })}
        </Box>
      )}
    </Box>
  );
}
