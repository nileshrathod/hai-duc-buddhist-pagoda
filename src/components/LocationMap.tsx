import {useEffect, useState} from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ExternalLink, Loader2, MapPin, Phone} from 'lucide-react';
import {VERIFIED_TEMPLE_INFO} from '../data/siteConfig';
import {useTheme} from '../context/ThemeContext';
import {GoogleMapsBrandIcon} from './BrandIcons';

interface LocationMapProps {
  heightClass?: string;
}

interface ResolvedPlace {
  position: {lat: number; lng: number};
  displayName: string;
  formattedAddress: string;
  googleMapsURI?: string;
}

function TempleFallbackCard({reason}: {reason?: string}) {
  return (
    <div className="h-full w-full flex flex-col justify-between p-6 sm:p-8 bg-[var(--bg-elevated)] text-[var(--text-primary)]">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent-gold)]">
          <MapPin className="w-4 h-4" aria-hidden="true" />
          <span>Regina, Saskatchewan, Canada</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
          {VERIFIED_TEMPLE_INFO.name}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
          {VERIFIED_TEMPLE_INFO.address.street}
          <br />
          {VERIFIED_TEMPLE_INFO.address.city}, {VERIFIED_TEMPLE_INFO.address.province}{' '}
          {VERIFIED_TEMPLE_INFO.address.postalCode}, {VERIFIED_TEMPLE_INFO.address.country}
        </p>
        {reason && (
          <p className="text-xs text-[var(--text-tertiary)] max-w-md pt-1">{reason}</p>
        )}
      </div>

      <div className="pt-6 flex flex-wrap items-center gap-3">
        <a
          href={VERIFIED_TEMPLE_INFO.links.googleMapsDirections}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors"
        >
          <GoogleMapsBrandIcon className="w-4 h-4" />
          <span>Get Directions</span>
        </a>
        <a
          href={VERIFIED_TEMPLE_INFO.links.googleMapsListing}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm font-medium hover:border-[var(--accent-gold)] transition-colors"
        >
          <MapPin className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
          <span>Google Maps</span>
        </a>
        <a
          href={VERIFIED_TEMPLE_INFO.phone.href}
          className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] text-sm hover:text-[var(--accent-gold)] transition-colors tabular-nums"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{VERIFIED_TEMPLE_INFO.phone.display}</span>
        </a>
      </div>
    </div>
  );
}

function InteractiveTempleMap() {
  const {theme} = useTheme();
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(true);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  useEffect(() => {
    let cancelled = false;

    if (status === APILoadingStatus.AUTH_FAILURE || status === APILoadingStatus.FAILED) {
      setIsSearching(false);
      setLookupError('Interactive map tiles are currently unavailable. Use the direct Google Maps links below for turn-by-turn directions.');
      return;
    }

    if (!placesLib) return;

    async function resolvePagodaLocation() {
      setIsSearching(true);
      setLookupError(null);
      try {
        const {places} = await placesLib.Place.searchByText({
          textQuery: VERIFIED_TEMPLE_INFO.mapsQuery,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
        });

        if (cancelled) return;

        const match = places?.[0];
        if (match?.location) {
          setResolvedPlace({
            position: {
              lat: match.location.lat(),
              lng: match.location.lng(),
            },
            displayName: match.displayName || VERIFIED_TEMPLE_INFO.name,
            formattedAddress:
              match.formattedAddress || VERIFIED_TEMPLE_INFO.address.fullSingleLine,
            googleMapsURI: match.googleMapsURI || VERIFIED_TEMPLE_INFO.links.googleMapsListing,
          });
        } else {
          setLookupError(
            'Unable to locate map coordinates right now. You can still open Google Maps directly using the buttons below.'
          );
        }
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError(
          'Interactive map preview could not be loaded. Use the direct Google Maps links below for accurate directions to 901 Cameron Street.'
        );
      } finally {
        if (!cancelled) {
          setIsSearching(false);
        }
      }
    }

    resolvePagodaLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, status]);

  if (lookupError || status === APILoadingStatus.AUTH_FAILURE || status === APILoadingStatus.FAILED) {
    return <TempleFallbackCard reason={lookupError || undefined} />;
  }

  if (isSearching || !resolvedPlace) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center gap-3 bg-[var(--bg-elevated)] text-[var(--text-secondary)] p-6">
        <Loader2 className="w-6 h-6 animate-spin text-[var(--accent-gold)]" aria-hidden="true" />
        <p className="text-sm">Loading interactive map for Hai Duc Buddhist Pagoda…</p>
      </div>
    );
  }

  return (
    <GoogleMap
      defaultCenter={resolvedPlace.position}
      defaultZoom={15}
      mapId="DEMO_MAP_ID"
      colorScheme={theme === 'dark' ? 'DARK' : 'LIGHT'}
      gestureHandling="cooperative"
      streetViewControl={false}
      mapTypeControl={false}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{width: '100%', height: '100%'}}
    >
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.position}
        title={resolvedPlace.displayName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#B58A35" borderColor="#28251F" glyphColor="#FAF8F2" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          onCloseClick={() => setInfoOpen(false)}
          maxWidth={270}
        >
          <div className="p-1 text-[#28251F]">
            <p className="font-serif text-base font-semibold leading-snug">
              {resolvedPlace.displayName}
            </p>
            <p className="text-xs text-[#686257] mt-1 leading-relaxed">
              {resolvedPlace.formattedAddress}
            </p>
            <div className="mt-2.5 flex items-center gap-3 text-xs font-medium">
              <a
                href={VERIFIED_TEMPLE_INFO.links.googleMapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#967025] underline hover:text-[#28251F]"
              >
                Get Directions
              </a>
              <a
                href={resolvedPlace.googleMapsURI || VERIFIED_TEMPLE_INFO.links.googleMapsListing}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#686257] underline hover:text-[#28251F]"
              >
                Open Listing
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function LocationMap({heightClass = 'h-[400px] sm:h-[440px]'}: LocationMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <div className="overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className={`w-full ${heightClass}`}>
        {apiKey ? (
          <APIProvider
            apiKey={apiKey}
            language="en"
            region="CA"
            libraries={['places', 'marker']}
          >
            <InteractiveTempleMap />
          </APIProvider>
        ) : (
          <TempleFallbackCard reason="Open Google Maps below for turn-by-turn directions, street view, and transit routes to 901 Cameron Street." />
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="text-xs text-[var(--text-secondary)]">
          <span className="font-medium text-[var(--text-primary)]">
            {VERIFIED_TEMPLE_INFO.address.street}
          </span>
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          <span>
            {VERIFIED_TEMPLE_INFO.address.city}, {VERIFIED_TEMPLE_INFO.address.provinceCode}{' '}
            {VERIFIED_TEMPLE_INFO.address.postalCode}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <a
            href={VERIFIED_TEMPLE_INFO.links.googleMapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)] transition-colors"
          >
            <GoogleMapsBrandIcon className="w-3.5 h-3.5" />
            <span>Get Directions</span>
          </a>
          <a
            href={VERIFIED_TEMPLE_INFO.links.googleMapsListing}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <span>Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
