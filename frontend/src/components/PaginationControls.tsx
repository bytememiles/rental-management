import { Button, HStack, Input, Text } from "@chakra-ui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export function PaginationControls({
  page,
  pages,
  onPageChange,
}: {
  page: number;
  pages: number;
  onPageChange: (page: number) => void;
}) {
  const [draft, setDraft] = useState(String(page));

  useEffect(() => {
    setDraft(String(page));
  }, [page]);

  const pageButtons = useMemo(() => {
    const windowSize = 2;
    const start = Math.max(1, page - windowSize);
    const end = Math.min(pages, page + windowSize);
    const items: (
      | { kind: "page"; key: string; page: number }
      | { kind: "ellipsis"; key: string }
    )[] = [];

    if (start > 1) {
      items.push({ kind: "page", key: "page-1", page: 1 });
      if (start > 2) items.push({ kind: "ellipsis", key: "ellipsis-start" });
    }

    for (let p = start; p <= end; p += 1) {
      items.push({ kind: "page", key: `page-${p}`, page: p });
    }

    if (end < pages) {
      if (end < pages - 1)
        items.push({ kind: "ellipsis", key: "ellipsis-end" });
      items.push({ kind: "page", key: `page-${pages}`, page: pages });
    }

    return items;
  }, [page, pages]);

  return (
    <>
      {/* Mobile: simple, friendly navigator */}
      <HStack
        pt="2"
        gap="3"
        justify="space-between"
        align="center"
        display={{ base: "flex", md: "none" }}
      >
        <Button
          size="sm"
          variant="outline"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
        >
          <ChevronLeft size={16} />
          Prev
        </Button>

        <Text fontSize="sm" color="fg.muted">
          Page {page} of {pages}
        </Text>

        <Button
          size="sm"
          variant="outline"
          onClick={() => onPageChange(Math.min(pages, page + 1))}
          disabled={page === pages}
        >
          Next
          <ChevronRight size={16} />
        </Button>
      </HStack>

      {/* Desktop/tablet: full pagination controls */}
      <HStack
        pt="2"
        gap="2"
        justify="center"
        align="center"
        wrap={{ base: "wrap", lg: "nowrap" }}
        display={{ base: "none", md: "flex" }}
      >
        <HStack gap="2" wrap="nowrap">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onPageChange(1)}
            disabled={page === 1}
          >
            First
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
          >
            <ChevronLeft size={16} />
            Prev
          </Button>
        </HStack>

        <HStack gap="1" wrap="wrap" justify="center">
          {pageButtons.map((item) =>
            item.kind === "ellipsis" ? (
              <Text key={item.key} px="2" color="fg.muted" fontSize="sm">
                …
              </Text>
            ) : (
              <Button
                key={item.key}
                size="sm"
                variant={item.page === page ? "solid" : "outline"}
                onClick={() => onPageChange(item.page)}
              >
                {item.page}
              </Button>
            ),
          )}
        </HStack>

        <HStack gap="2" wrap="nowrap">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onPageChange(Math.min(pages, page + 1))}
            disabled={page === pages}
          >
            Next
            <ChevronRight size={16} />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onPageChange(pages)}
            disabled={page === pages}
          >
            Last
          </Button>
        </HStack>

        <HStack gap="2" wrap="nowrap">
          <Text fontSize="sm" color="fg.muted" whiteSpace="nowrap">
            Go to
          </Text>
          <Input
            size="sm"
            width="80px"
            inputMode="numeric"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              const parsed = Number(draft);
              if (!Number.isFinite(parsed)) return;
              onPageChange(Math.max(1, Math.min(pages, parsed)));
            }}
          />
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const parsed = Number(draft);
              if (!Number.isFinite(parsed)) return;
              onPageChange(Math.max(1, Math.min(pages, parsed)));
            }}
          >
            Go
          </Button>
        </HStack>
      </HStack>
    </>
  );
}
