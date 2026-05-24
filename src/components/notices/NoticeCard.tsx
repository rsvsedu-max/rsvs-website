import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";
import type { Notice } from "@/types/database";

interface NoticeCardProps {
  notice: Notice;
  compact?: boolean;
}

export function NoticeCard({ notice, compact = false }: NoticeCardProps) {
  return (
    <Card hover={!compact} className={compact ? "p-4" : "p-5"}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {notice.is_important && <Badge variant="important">Important</Badge>}
          <time className="text-xs text-muted" dateTime={notice.published_at}>
            {formatDate(notice.published_at)}
          </time>
        </div>
      </div>
      <h3 className="mt-2 font-display text-base font-semibold text-foreground sm:text-lg">
        {notice.title}
      </h3>
      <p className={compact ? "mt-2 line-clamp-2 text-sm text-muted" : "mt-3 text-sm text-muted"}>
        {notice.content}
      </p>
      {!compact && notice.attachment_url && (
        <a
          href={notice.attachment_url}
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download attachment
        </a>
      )}
      {compact && (
        <Link href="/notices" className="mt-3 inline-block text-sm font-medium text-primary">
          Read more →
        </Link>
      )}
    </Card>
  );
}
