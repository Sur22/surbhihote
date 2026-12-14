import { cn } from "@/lib/utils";

type ProtectedImageProps = {
  src: string;
  alt: string;
  /** Classes for the photo itself. */
  className?: string;
  /** Classes for the frame around the photo. Must size the frame (e.g. an aspect ratio). */
  wrapperClassName?: string;
  /** Optional click handler, e.g. to open a larger view. */
  onClick?: () => void;
};

/**
 * A photo wrapped so the easy ways of saving it are blocked: right-click
 * "Save image as", dragging the photo to the desktop, and long-press save on
 * phones. A transparent layer sits over the photo, so a right-click lands on
 * the layer instead of on the image.
 */
export function ProtectedImage({
  src,
  alt,
  className,
  wrapperClassName,
  onClick,
}: ProtectedImageProps) {
  return (
    <div
      className={cn("relative overflow-hidden", wrapperClassName)}
      onContextMenu={(event) => event.preventDefault()}
      onClick={onClick}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        draggable={false}
        className={cn(
          "h-full w-full object-cover select-none [-webkit-user-drag:none] [user-drag:none]",
          className,
        )}
      />
      {/* Transparent shield: pointer actions hit this instead of the photo. */}
      <div aria-hidden="true" className="absolute inset-0" />
    </div>
  );
}
