// Единственное место, где используется библиотека иконок.
// Если захотите заменить feather-icons-react (например, на react-feather) — правьте только этот файл.
import FeatherIcon from "feather-icons-react";

export type IconName =
  | "menu" | "x" | "play" | "arrow-right" | "arrow-left" | "phone" | "mail"
  | "map-pin" | "facebook" | "copy" | "check" | "search" | "clock" | "youtube"
  | "share-2" | "heart" | "users" | "book-open"
  | "lock" | "loader" | "edit-3" | "eye" | "rotate-ccw" | "save" | "log-out"
  | "droplet" | "cloud" | "check-circle" | "shield" | "trash-2" | "plus" | "minus"
  | "camera" | "image" | "trash" | "edit" | "chevron-down" | "chevron-up" | "more-horizontal";

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return <FeatherIcon icon={name} size={size} className={className} aria-hidden="true" />;
}
