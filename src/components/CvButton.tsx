import Button from "@/components/Button";
import { site } from "@/content/site";

/** "Download CV" button. Always points at the CV file with the download attribute. */
export default function CvButton({
  variant = "secondary",
  size = "md",
  className,
  onClick,
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Button
      href={site.cv.href}
      download
      variant={variant}
      size={size}
      className={className}
      onClick={onClick}
    >
      {site.cv.label}
    </Button>
  );
}
