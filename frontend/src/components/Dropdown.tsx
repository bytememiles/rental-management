import { Box, Button, Text } from "@chakra-ui/react";
import { ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { useDismissableLayer } from "../hooks/useDismissableLayer";

export type DropdownOption = { label: string; value: string };

export function Dropdown({
  value,
  onChange,
  options,
  minWidth = "240px",
}: {
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  minWidth?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useDismissableLayer({
    open,
    rootRef,
    onDismiss: () => setOpen(false),
  });

  return (
    <Box ref={rootRef} minW={minWidth} position="relative">
      <Button
        size="xs"
        width="full"
        justifyContent="space-between"
        variant="subtle"
        bg="whiteAlpha.200"
        color="accent.contrast"
        _hover={{ bg: "whiteAlpha.300" }}
        _active={{ bg: "whiteAlpha.300" }}
        fontWeight="medium"
        borderRadius="lg"
        onClick={() => setOpen((v: boolean) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Text fontSize="xs" truncate>
          {selected?.label}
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
          borderColor="whiteAlpha.300"
          bg="lake.900"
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
                bg={isSelected ? "lake.700" : "transparent"}
                color="white"
                _hover={{ bg: isSelected ? "lake.700" : "lake.800" }}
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
