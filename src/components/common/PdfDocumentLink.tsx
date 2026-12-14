import { FileText } from "lucide-react";

interface PdfDocumentLinkProps {
  fileName: string;
  href?: string;
}

export function PdfDocumentLink({
  fileName,
  href = "#document",
}: PdfDocumentLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => e.preventDefault()}
      className="inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-heading)] transition-colors hover:text-[var(--brand-primary)]"
    >
      <span className="inline-flex size-5 shrink-0 items-center justify-center rounded bg-red-50 text-red-600">
        <FileText className="size-3.5" aria-hidden="true" />
      </span>
      <span className="truncate">{fileName}</span>
    </a>
  );
}
