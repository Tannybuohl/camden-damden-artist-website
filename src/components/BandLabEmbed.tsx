import { getBandLabEmbedUrl } from '../data/catalog';

interface BandLabEmbedProps {
  revisionId: string;
  title: string;
  height?: number;
}

export function BandLabEmbed({ revisionId, title, height = 202 }: BandLabEmbedProps) {
  return (
    <div className="w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container">
      <iframe
        src={getBandLabEmbedUrl(revisionId)}
        title={`${title} — BandLab embed player`}
        width="100%"
        height={height}
        loading="lazy"
        allow="autoplay"
        className="w-full block border-0"
      />
    </div>
  );
}
