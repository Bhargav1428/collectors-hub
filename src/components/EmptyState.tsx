import { PackageOpen } from "lucide-react";

interface Props {
  title: string;
  message: string;
}

export default function EmptyState({
  title,
  message,
}: Props) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <PackageOpen size={32} />
      </div>

      <h3>{title}</h3>

      <p>{message}</p>
    </div>
  );
}