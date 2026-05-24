import { siteConfig } from "@/config/site";

interface MapEmbedProps {
  title?: string;
}

export function MapEmbed({ title = "Find us on the map" }: MapEmbedProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border shadow-sm">
      <iframe
        title={title}
        src={siteConfig.map.embedUrl}
        width="100%"
        height="360"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full"
      />
      <div className="border-t border-border bg-surface-alt px-4 py-3 text-center text-sm">
        <a
          href={siteConfig.map.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary hover:underline"
        >
          Open in Google Maps →
        </a>
      </div>
    </div>
  );
}
