"use client";

import { cn } from "@/lib/utils";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
  flexRender,
} from "@tanstack/react-table";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type {
  Application,
  SortColumn,
  SortDirection,
} from "@/types/applications";
import { getApplications } from "@/lib/applications/api";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { format, parseISO } from "date-fns";
import { Header } from "@/components/header";
import { Container } from "@/components/container";

export interface ProfileProps {
  className?: string;
}

export const Profile: React.FC<ProfileProps> = (props) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [data, setData] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [total, setTotal] = useState(0);

  // Get query parameters
  const sortColumn = searchParams.get("sortColumn") as SortColumn | null;
  const sortDirection =
    (searchParams.get("sortDirection") as SortDirection) || "asc";
  const page = Number.parseInt(searchParams.get("page") || "1", 10);
  const perPage = Number.parseInt(searchParams.get("perPage") || "10", 10);

  // Update sorting state when URL params change
  useEffect(() => {
    if (sortColumn) {
      setSorting([{ id: sortColumn, desc: sortDirection === "desc" }]);
    } else {
      setSorting([]);
    }
  }, [sortColumn, sortDirection]);

  const handleSort = (columnId: string) => {
    const params = new URLSearchParams(searchParams.toString());

    // Cycle through: null -> asc -> desc -> null
    if (sortColumn === columnId) {
      if (sortDirection === "asc") {
        params.set("sortDirection", "desc");
      } else {
        // Remove sorting
        params.delete("sortColumn");
        params.delete("sortDirection");
      }
    } else {
      // Start with asc
      params.set("sortColumn", columnId);
      params.set("sortDirection", "asc");
    }

    router.push(`?${params.toString()}`);
  };

  const columns: ColumnDef<Application>[] = [
    {
      accessorKey: "company",
      header: () => {
        const isActive = sortColumn === "company";
        return (
          <button
            type="button"
            onClick={() => handleSort("company")}
            className="flex items-center gap-2 hover:underline"
          >
            Company
            {isActive && sortDirection === "asc" ? (
              <ChevronUp className="h-4 w-4" />
            ) : isActive && sortDirection === "desc" ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronsUpDown className="h-4 w-4 opacity-50" />
            )}
          </button>
        );
      },
    },
    {
      accessorKey: "jobTitle",
      header: () => {
        const isActive = sortColumn === "jobTitle";
        return (
          <button
            type="button"
            onClick={() => handleSort("jobTitle")}
            className="flex items-center gap-2 hover:underline"
          >
            Job Title
            {isActive && sortDirection === "asc" ? (
              <ChevronUp className="h-4 w-4" />
            ) : isActive && sortDirection === "desc" ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronsUpDown className="h-4 w-4 opacity-50" />
            )}
          </button>
        );
      },
    },
    {
      accessorKey: "status",
      header: () => {
        const isActive = sortColumn === "status";
        return (
          <button
            type="button"
            onClick={() => handleSort("status")}
            className="flex items-center gap-2 hover:underline"
          >
            Status
            {isActive && sortDirection === "asc" ? (
              <ChevronUp className="h-4 w-4" />
            ) : isActive && sortDirection === "desc" ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronsUpDown className="h-4 w-4 opacity-50" />
            )}
          </button>
        );
      },
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        return (
          <span>
            {status}
            {status === "Offer Received" && " 🎉🎉"}
          </span>
        );
      },
    },
    {
      accessorKey: "date",
      header: () => {
        const isActive = sortColumn === "date";
        return (
          <button
            type="button"
            onClick={() => handleSort("date")}
            className="flex items-center gap-2 hover:underline"
          >
            Date
            {isActive && sortDirection === "asc" ? (
              <ChevronUp className="h-4 w-4" />
            ) : isActive && sortDirection === "desc" ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronsUpDown className="h-4 w-4 opacity-50" />
            )}
          </button>
        );
      },
      cell: ({ row }) => {
        const dateStr = row.getValue("date") as string;
        return format(parseISO(dateStr), "M/d/yyyy");
      },
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);

      try {
        const response = await getApplications({
          sortColumn,
          sortDirection,
          page,
          perPage,
        });

        setData(response.applications);
        setTotal(response.total);
      } catch (error) {
        // TODO: What do we want to do here?
        console.error("Failed to fetch applications:", error);
        setData([]);
        setTotal(0);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [sortColumn, sortDirection, page, perPage]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
  });

  const totalPages = Math.ceil(total / perPage);

  const updateURL = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    router.push(`?${params.toString()}`);
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | "ellipsis")[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      // Calculate range around current page
      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);

      // Add ellipsis after first page if needed
      if (start > 2) {
        pages.push("ellipsis");
      }

      // Add pages around current page
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      // Add ellipsis before last page if needed
      if (end < totalPages - 1) {
        pages.push("ellipsis");
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className={cn("space-y-4", props.className)}>
      <Header />
      <Container>
        <h1 className="text-2xl font-bold mb-4">Application Status</h1>
        <Table>
          <TableHeader className="bg-[var(--color-basta-dark-blue)]/20">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Loading...
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No applications found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* Pagination Controls */}
        <div className="flex items-center justify-center px-2">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (page > 1) updateURL(page - 1);
                  }}
                  className={
                    page === 1
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
              {getPageNumbers().map((pageNum, idx) => {
                const key =
                  pageNum === "ellipsis"
                    ? `ellipsis-${idx}`
                    : `page-${pageNum}`;
                return pageNum === "ellipsis" ? (
                  <PaginationItem key={key}>
                    <PaginationEllipsis />
                  </PaginationItem>
                ) : (
                  <PaginationItem key={key}>
                    <PaginationLink
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        updateURL(pageNum);
                      }}
                      isActive={page === pageNum}
                      className="cursor-pointer"
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}
              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (page < totalPages) updateURL(page + 1);
                  }}
                  className={
                    page >= totalPages
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </Container>
    </div>
  );
};

export default Profile;
