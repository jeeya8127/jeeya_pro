import { cn } from "@/lib/utils";

interface PriceTagProps {
  price: bigint;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function PriceTag({ price, className, size = "md" }: PriceTagProps) {
  const priceNum = Number(price);

  const sizeClasses = {
    sm: "text-sm font-semibold",
    md: "text-base font-bold",
    lg: "text-xl font-bold",
  };

  return (
    <span
      className={cn("text-accent font-display", sizeClasses[size], className)}
    >
      ₹{priceNum}
    </span>
  );
}
