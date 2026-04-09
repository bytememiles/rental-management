import {
  Box,
  Button,
  HStack,
  Table,
  type TableRowProps,
  Text,
} from "@chakra-ui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ComponentType } from "react";
import { DATA_TABLE_EMPTY_MIN_H, EmptyStatePanel } from "./EmptyStatePanel";

export interface Column<T> {
  header: string;
  accessor: (row: T) => React.ReactNode;
}

export interface DataTableEmptyState {
  title: string;
  description: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number }>;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  emptyMessage?: string;
  /** Rich empty UI (keeps table headers like a real table shell). */
  emptyState?: DataTableEmptyState;
  /** Optional row styling (e.g. muted background for hidden records). */
  getRowProps?: (row: T) => TableRowProps | undefined;
  keyAccessor: (row: T) => string | number;
  onPageChange: (page: number) => void;
  page: number;
  pages: number;
}

export function DataTable<T>({
  columns,
  data,
  emptyMessage = "No data available.",
  emptyState,
  getRowProps,
  keyAccessor,
  onPageChange,
  page,
  pages,
}: DataTableProps<T>) {
  if (data.length === 0 && emptyState) {
    return (
      <Table.ScrollArea>
        <Table.Root size="sm" variant="outline">
          <Table.Header>
            <Table.Row>
              {columns.map((col) => (
                <Table.ColumnHeader key={col.header}>
                  {col.header}
                </Table.ColumnHeader>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Cell colSpan={columns.length} p="0" borderBottom="none">
                <Box
                  bg="bg.subtle"
                  minH={DATA_TABLE_EMPTY_MIN_H}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  <EmptyStatePanel
                    icon={emptyState.icon}
                    title={emptyState.title}
                    description={emptyState.description}
                  />
                </Box>
              </Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </Table.ScrollArea>
    );
  }

  if (data.length === 0) {
    return (
      <Text color="fg.muted" fontSize="sm">
        {emptyMessage}
      </Text>
    );
  }

  return (
    <>
      <Table.ScrollArea>
        <Table.Root size="sm" variant="outline">
          <Table.Header>
            <Table.Row>
              {columns.map((col) => (
                <Table.ColumnHeader key={col.header}>
                  {col.header}
                </Table.ColumnHeader>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {data.map((row) => {
              const rowProps = getRowProps?.(row);
              return (
                <Table.Row key={keyAccessor(row)} {...rowProps}>
                  {columns.map((col) => (
                    <Table.Cell key={col.header}>
                      {col.accessor(row)}
                    </Table.Cell>
                  ))}
                </Table.Row>
              );
            })}
          </Table.Body>
        </Table.Root>
      </Table.ScrollArea>

      {pages > 1 && (
        <HStack justify="center" gap="4" pt="2">
          <Button
            size="xs"
            variant="outline"
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
          >
            <ChevronLeft size={14} />
            Previous
          </Button>
          <Text fontSize="xs" color="fg.muted">
            Page {page} of {pages}
          </Text>
          <Button
            size="xs"
            variant="outline"
            onClick={() => onPageChange(page + 1)}
            disabled={page === pages}
          >
            Next
            <ChevronRight size={14} />
          </Button>
        </HStack>
      )}
    </>
  );
}
