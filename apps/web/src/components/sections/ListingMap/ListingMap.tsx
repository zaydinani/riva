'use client';

import Image from 'next/image';
import clsx from 'clsx';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Link } from '@/i18n/navigation';
import styles from './ListingMap.module.scss';
import type { ListingMapLabels, MapListing } from './types';

// Leaflet touches `window` and is only needed on this view: loaded in the browser, on demand.
const ListingMapCanvas = dynamic(() => import('./ListingMapCanvas'), {
  ssr: false,
  loading: () => null,
});

type ListingMapProps = {
  listings: MapListing[];
  labels: ListingMapLabels;
};

/**
 * Map view of the Properties page: price pins on a real map (OpenStreetMap tiles through Leaflet),
 * the list of homes beside it, and the chosen home as a card over the map. The pins and the list
 * rows are buttons; choosing one in either place selects it in both.
 */
export function ListingMap({ listings, labels }: ListingMapProps) {
  const [selectedId, setSelectedId] = useState(listings[0]?.id);
  const selected = listings.find((listing) => listing.id === selectedId) ?? listings[0];

  return (
    <div className={styles.listingMap}>
      <div className={styles.listingMapStage} role="region" aria-label={labels.map}>
        <p className={styles.listingMapLoading}>{labels.loading}</p>
        <ListingMapCanvas
          listings={listings}
          selectedId={selected?.id}
          onSelect={setSelectedId}
          className={styles.listingMapCanvas}
        />
        {selected && (
          <article className={styles.listingMapCard}>
            <div className={styles.listingMapCardMedia}>
              <ImagePlaceholder
                ratio="fill"
                label={selected.photoLabel}
                photo={selected.photo ? { src: selected.photo } : undefined}
                sizes="320px"
                caption={selected.photoCaption}
              />
            </div>
            <div className={styles.listingMapCardBody}>
              <p className={styles.listingMapCardMeta}>
                <span>{selected.place}</span>
                <span className={styles.listingMapNumbers}>{selected.reference}</span>
              </p>
              <h2 className={styles.listingMapCardTitle}>{selected.title}</h2>
              <p className={clsx(styles.listingMapCardPrice, styles.listingMapNumbers)}>
                {selected.price}
              </p>
              <p className={styles.listingMapCardFoot}>
                <span className={styles.listingMapNumbers}>{selected.facts}</span>
                <Link href={selected.href} className={styles.listingMapCardLink}>
                  {labels.see}
                </Link>
              </p>
            </div>
          </article>
        )}
      </div>

      <div className={styles.listingMapList}>
        <p className={styles.listingMapListHead}>{labels.list}</p>
        <ul className={styles.listingMapRows}>
          {listings.map((listing) => (
            <li key={listing.id}>
              <button
                type="button"
                className={clsx(
                  styles.listingMapRow,
                  listing.id === selected?.id && styles.listingMapRowIsOn,
                )}
                aria-pressed={listing.id === selected?.id}
                onClick={() => setSelectedId(listing.id)}
              >
                <span className={styles.listingMapThumb} aria-hidden="true">
                  {listing.photo && <Image src={listing.photo} alt="" fill sizes="84px" />}
                </span>
                <span className={styles.listingMapRowText}>
                  <small>{listing.place}</small>
                  <b>{listing.title}</b>
                  <span className={styles.listingMapNumbers}>{listing.price}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
