import { Button, HStack, Table, Text } from "@chakra-ui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface Column<T> {
  header: string;
  accessor: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  emptyMessage?: string;
  keyAccessor: (row: T) => string | number;
  onPageChange: (page: number) => void;
  page: number;
  pages: number;
}

export function DataTable<T>({
  columns,
  data,
  emptyMessage = "No data available.",
  keyAccessor,
  onPageChange,
  page,
  pages,
}: DataTableProps<T>) {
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
            {data.map((row) => (
              <Table.Row key={keyAccessor(row)}>
                {columns.map((col) => (
                  <Table.Cell key={col.header}>{col.accessor(row)}</Table.Cell>
                ))}
              </Table.Row>
            ))}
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
