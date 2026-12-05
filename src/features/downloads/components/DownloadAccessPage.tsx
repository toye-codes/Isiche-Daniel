import Link from "next/link";
import { CircleAlert, Download, FileAudio } from "lucide-react";

import type { DownloadAccessItem } from "../services/download-access";

type DownloadAccessPageProps = {
  token: string;
  orderReference: string;
  expiresAt: Date;
  items: DownloadAccessItem[];
};

function formatExpiry(expiresAt: Date): string {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "long",
    timeZone: "Africa/Lagos",
  }).format(expiresAt);
}

export function DownloadUnavailablePage() {
  return (
    <main className="site-container max-w-3xl py-16 sm:py-24">
      <p className="eyebrow">Download access</p>
      <h1 className="text-page-heading">This download link is unavailable</h1>
      <p className="text-body mt-4 text-muted-foreground">
        The link may be invalid, expired, revoked, or connected to an order that
        is not available for download. Check the most recent email from the store
        or contact support with your order reference.
      </p>
      <Link className="button button-secondary mt-8 inline-flex" href="/loopstore">
        Return to the store
      </Link>
    </main>
  );
}

export function DownloadAccessPage({
  token,
  orderReference,
  expiresAt,
  items,
}: DownloadAccessPageProps) {
  return (
    <main className="site-container max-w-4xl py-16 sm:py-24">
      <p className="eyebrow">Order {orderReference}</p>
      <h1 className="text-page-heading">Your downloads</h1>
      <p className="text-body mt-4 text-muted-foreground">
        Download your purchased files below. Keep this link private. It remains
        valid until {formatExpiry(expiresAt)} and allows multiple downloads while
        it is active.
      </p>

      {items.length === 0 ? (
        <div className="mt-8 rounded-card border border-border bg-surface-muted p-5 sm:p-6">
          <p className="font-semibold">No downloadable items were found.</p>
          <p className="text-small mt-1 text-muted-foreground">
            Contact support with your order reference for help.
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="rounded-card border border-border bg-surface p-5 sm:p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-surface-muted text-foreground"
                    aria-hidden="true"
                  >
                    <FileAudio size={18} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <p className="break-words font-display text-xl font-semibold">
                      {item.productName}
                    </p>
                    <p className="text-small mt-1 break-all text-muted-foreground">
                      {item.fileName ?? "Filename unavailable"}
                    </p>
                  </div>
                </div>

                {item.available ? (
                  <a
                    className="button button-primary w-full sm:w-auto"
                    href={`/api/downloads/${encodeURIComponent(token)}/${encodeURIComponent(item.id)}`}
                    rel="noreferrer"
                  >
                    <Download size={16} strokeWidth={1.8} aria-hidden="true" />
                    Download
                  </a>
                ) : (
                  <span className="text-small inline-flex items-center gap-2 font-semibold text-muted-foreground">
                    <CircleAlert size={16} strokeWidth={1.8} aria-hidden="true" />
                    Unavailable
                  </span>
                )}
              </div>

              {!item.available && (
                <p className="text-small mt-4 text-muted-foreground">
                  This item is not available for download. Contact support with
                  your order reference for help.
                </p>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className="text-small mt-8 text-muted-foreground">
        For security, download links are generated only when you request them
        and expire after five minutes.
      </p>
      <Link className="text-link mt-6 inline-flex" href="/loopstore">
        Return to the store
      </Link>
    </main>
  );
}
