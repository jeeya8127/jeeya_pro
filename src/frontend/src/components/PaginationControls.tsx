import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

const MAX_VISIBLE_PAGES = 5;

function getPageNumbers(
  current: number,
  total: number,
): (number | "ellipsis")[] {
  if (total <= MAX_VISIBLE_PAGES) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "ellipsis")[] = [];
  const halfWindow = Math.floor(MAX_VISIBLE_PAGES / 2);
  let start = Math.max(2, current - halfWindow);
  let end = Math.min(total - 1, current + halfWindow);

  if (current - 1 <= halfWindow)
    end = Math.min(total - 1, MAX_VISIBLE_PAGES - 1);
  if (total - current <= halfWindow)
    start = Math.max(2, total - MAX_VISIBLE_PAGES + 2);

  pages.push(1);
  if (start > 2) pages.push("ellipsis");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("ellipsis");
  pages.push(total);
  return pages;
}

export function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <nav
      className={cn("pagination-container", className)}
      aria-label="Pagination"
      data-ocid="pagination-controls"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className={cn(
          "pagination-button pagination-button-nav",
          currentPage <= 1 && "opacity-40 cursor-not-allowed",
        )}
        aria-label="Previous page"
        data-ocid="pagination-prev"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {pages.map((page, idx) =>
        page === "ellipsis" ? (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: index is stable for ellipsis gaps
            key={`ellipsis-${idx}`}
            className="pagination-ellipsis"
            aria-hidden="true"
          >
            …
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={cn(
              "pagination-button",
              page === currentPage
                ? "pagination-button-active"
                : "pagination-button-inactive",
            )}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
            data-ocid={`pagination-page-${page}`}
          >
            {page}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={cn(
          "pagination-button pagination-button-nav",
          currentPage >= totalPages && "opacity-40 cursor-not-allowed",
        )}
        aria-label="Next page"
        data-ocid="pagination-next"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
}
