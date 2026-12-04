import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaGlobe,
  FaMapMarkerAlt,
  FaTimes,
} from "react-icons/fa";

import Title from "../components/Title";

// ==========================================
// API CONFIGURATION
// ==========================================

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const CLIENTS_API = `${API_URL}/api/clients/website`;

// Popup open/close animation length (ms). Keep in sync with duration-300 below.
const MODAL_ANIMATION_MS = 280;

// ==========================================
// CONSTANTS
// ==========================================

// `label` is used on the filter buttons, `heading` inside the popup.
const SECTORS = [
  {
    id: "government",
    label: "Government",
    heading: "Government & Public Sector",
  },
  {
    id: "private",
    label: "Private",
    heading: "Private Sector",
  },
  {
    id: "international",
    label: "International",
    heading: "International",
  },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

// ==========================================
// HELPER FUNCTIONS
// ==========================================

const getLogoUrl = (logo) => {
  if (!logo) return "";

  if (typeof logo === "string") {
    return logo;
  }

  return logo.url || "";
};

const getWorkText = (item) => {
  if (typeof item === "string") {
    return item;
  }

  if (!item || typeof item !== "object") {
    return "";
  }

  return (
    item.name ||
    item.title ||
    item.description ||
    item.projectName ||
    ""
  );
};

const getSectorId = (client) =>
  String(client.sector || "").toLowerCase();

const getSectorHeading = (client) =>
  SECTORS.find((sector) => sector.id === getSectorId(client))
    ?.heading || "";

// Stable id used to remember which client's popup is open.
const getClientKey = (client) =>
  client._id ||
  `${getSectorId(client)}-${client.shortName || client.name}`;

// { city, state, country } -> "New Delhi, Delhi, India"
const getLocation = (location) => {
  if (!location) return "";

  if (typeof location === "string") return location;

  return [location.address, location.city, location.state, location.country]
    .filter(Boolean)
    .join(", ");
};

// Returns { href, label } for a safe http(s) link, or null.
const getWebsite = (website) => {
  if (!website || typeof website !== "string") return null;

  const trimmed = website.trim();
  if (!trimmed) return null;

  const href = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(href);
    return { href: url.href, label: url.host.replace(/^www\./, "") };
  } catch {
    return null;
  }
};

// ==========================================
// NORMALIZE API RESPONSE
// ==========================================

const normalizeClients = (result) => {
  const responseData = result?.data;

  // Case 1: Backend returns a direct array
  if (Array.isArray(responseData)) {
    return responseData;
  }

  // Case 2: Backend returns grouped clients
  // {
  //   government: [],
  //   private: [],
  //   international: []
  // }

  if (
    !responseData ||
    typeof responseData !== "object"
  ) {
    return [];
  }

  return Object.entries(responseData)
    .filter(([, clients]) => Array.isArray(clients))
    .flatMap(([sector, clients]) =>
      clients.map((client) => ({
        ...client,
        sector: client.sector || sector,
      }))
    );
};

// ==========================================
// CLIENT LOGO
// ==========================================

const ClientLogo = ({
  client,
  className = "h-20",
  imageClassName = "max-h-16",
  textClassName = "text-2xl",
}) => {
  const [logoFailed, setLogoFailed] = useState(false);

  const logoUrl = getLogoUrl(client.logo);

  useEffect(() => {
    setLogoFailed(false);
  }, [logoUrl]);

  return (
    <div className={`flex items-center justify-center ${className}`}>
      {!logoUrl || logoFailed ? (
        <span className={`font-bold text-heading ${textClassName}`}>
          {client.shortName || client.name?.slice(0, 3) || "Client"}
        </span>
      ) : (
        <img
          src={logoUrl}
          alt={`${client.name || "Client"} logo`}
          loading="lazy"
          onError={() => setLogoFailed(true)}
          className={`max-w-full object-contain ${imageClassName}`}
        />
      )}
    </div>
  );
};

// ==========================================
// CLIENT CARD (logo + name only — opens popup)
// ==========================================

const ClientCard = ({ client, onOpen }) => (
  <button
    type="button"
    onClick={() => onOpen(client._key)}
    aria-label={`View details of ${client.name}`}
    className={`group flex h-full w-full cursor-pointer flex-col items-center border border-border bg-surface p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
  >
    <ClientLogo client={client} />

    <h3 className="mt-3 line-clamp-2 text-sm font-semibold leading-snug text-heading transition-colors group-hover:text-primary">
      {client.name}
    </h3>
  </button>
);

// ==========================================
// CLIENT SKELETON
// ==========================================

const ClientSkeleton = () => (
  <div className="animate-pulse border border-border bg-surface p-4">
    <div className="mx-auto h-20 w-3/4 bg-background" />
    <div className="mx-auto mt-4 h-4 w-2/3 bg-background" />
  </div>
);

// ==========================================
// CLIENT DETAILS (content inside popup)
// ==========================================

const ClientDetails = ({ client, titleId }) => {
  const [entered, setEntered] = useState(false);

  // Soft fade/slide-in every time a client's details appear.
  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 20);
    return () => clearTimeout(timer);
  }, []);

  const work = Array.isArray(client.work)
    ? client.work.map(getWorkText).filter(Boolean)
    : [];

  const sectorHeading = getSectorHeading(client);
  const clientLocation = getLocation(client.location);
  const website = getWebsite(client.website);
  const hasDetails = Boolean(client.scope) || work.length > 0;

  return (
    <div
      className={`p-5 transition-all duration-500 motion-reduce:transition-none sm:p-8 ${
        entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      {/* HEADER */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="w-full shrink-0 border border-border bg-background p-4 sm:w-44">
          <ClientLogo
            client={client}
            className="h-24"
            imageClassName="max-h-20"
            textClassName="text-3xl"
          />
        </div>

        <div>
          {sectorHeading && (
            <span className="inline-block bg-background px-3 py-1 text-xs font-semibold text-primary">
              {sectorHeading}
            </span>
          )}

          <h2
            id={titleId}
            className="mt-3 text-2xl font-bold leading-snug text-heading sm:text-3xl"
          >
            {client.name}
          </h2>

          {client.shortName && (
            <p className="mt-1 text-sm font-medium text-muted">
              {client.shortName}
            </p>
          )}

          {(clientLocation || website) && (
            <ul className="mt-3 space-y-1.5 text-sm text-muted">
              {clientLocation && (
                <li className="flex items-center gap-2">
                  <FaMapMarkerAlt
                    className="size-3.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {clientLocation}
                </li>
              )}

              {website && (
                <li className="flex items-center gap-2">
                  <FaGlobe
                    className="size-3.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <a
                    href={website.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-primary hover:underline ${focusRing}`}
                  >
                    {website.label}
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
      </div>

      {/* SCOPE */}
      {client.scope && (
        <div className="mt-8 border-t border-border pt-6">
          <h3 className="text-sm font-semibold text-heading">
            Scope
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-body">
            {client.scope}
          </p>
        </div>
      )}

      {/* WORK */}
      {work.length > 0 && (
        <div className="mt-6 border-t border-border pt-6">
          <h3 className="text-sm font-semibold text-heading">
            Our Work
            <span className="ml-2 font-normal text-muted">
              ({work.length})
            </span>
          </h3>

          <ul className="mt-4 space-y-3">
            {work.map((item, index) => (
              <li
                key={`${client._key}-${index}`}
                className="flex items-start gap-3 text-sm leading-relaxed text-body"
              >
                <span
                  className="mt-1.5 size-2 shrink-0 rounded-full bg-secondary"
                  aria-hidden="true"
                />

                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* NO EXTRA DETAILS */}
      {!hasDetails && (
        <p className="mt-8 border-t border-border pt-6 text-sm text-muted">
          More details about our work with this client will be added soon.
        </p>
      )}
    </div>
  );
};

// ==========================================
// CLIENT MODAL (animated popup shell)
// ==========================================

const ClientModal = ({
  client,
  position,
  count,
  onClose,
  onPrev,
  onNext,
}) => {
  const [visible, setVisible] = useState(false);
  const closeTimer = useRef(null);

  const titleId = "client-modal-title";

  // Open: mount hidden, then flip to visible so the CSS transition runs.
  // Also lock page scroll and give focus back to the card on unmount.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const openTimer = setTimeout(() => setVisible(true), 20);

    document.body.style.overflow = "hidden";

    return () => {
      clearTimeout(openTimer);
      clearTimeout(closeTimer.current);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, []);

  // Close: play the exit animation first, then tell the parent to unmount.
  const handleClose = useCallback(() => {
    setVisible(false);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(onClose, MODAL_ANIMATION_MS);
  }, [onClose]);

  // Keyboard: Esc closes, arrows move between clients.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") handleClose();
      if (event.key === "ArrowLeft" && onPrev) onPrev();
      if (event.key === "ArrowRight" && onNext) onNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose, onPrev, onNext]);

  const navButton = `flex size-10 items-center justify-center border border-border text-primary transition-colors hover:bg-background disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent ${focusRing}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* BACKDROP */}
      <div
        onClick={handleClose}
        aria-hidden="true"
        className={`absolute inset-0 bg-footer/80 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* PANEL */}
      <div
        className={`relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden bg-surface shadow-2xl transition-all duration-300 ease-out motion-reduce:transition-none ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-8 scale-95 opacity-0"
        }`}
      >
        {/* TOP BAR */}
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
          <p className="text-sm text-muted" aria-live="polite">
            Client {position} of {count}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev || undefined}
              disabled={!onPrev}
              aria-label="Previous client"
              className={navButton}
            >
              <FaChevronLeft className="size-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onNext || undefined}
              disabled={!onNext}
              aria-label="Next client"
              className={navButton}
            >
              <FaChevronRight className="size-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              autoFocus
              onClick={handleClose}
              aria-label="Close client details"
              className={`flex size-10 items-center justify-center bg-primary text-surface transition-colors hover:bg-footer ${focusRing}`}
            >
              <FaTimes className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* SCROLLABLE BODY — keyed so details re-animate when switching clients */}
        <div className="overflow-y-auto">
          <ClientDetails
            key={client._key}
            client={client}
            titleId={titleId}
          />
        </div>
      </div>
    </div>
  );
};

// ==========================================
// CLIENTS PAGE
// ==========================================

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [sectorFilter, setSectorFilter] = useState("all");
  const [selectedKey, setSelectedKey] = useState(null);

  // ========================================
  // FETCH CLIENTS
  // ========================================

  const fetchClients = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(CLIENTS_API, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        signal,
      });

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(
          result.message || "Failed to fetch clients."
        );
      }

      setClients(normalizeClients(result));
    } catch (error) {
      if (error.name === "AbortError") return;

      console.error("CLIENTS FETCH ERROR:", error);

      setError(
        error.message || "Something went wrong while loading clients."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  // ========================================
  // INITIAL API CALL
  // ========================================

  useEffect(() => {
    const controller = new AbortController();

    fetchClients(controller.signal);

    return () => controller.abort();
  }, [fetchClients]);

  // ========================================
  // PREPARE + SORT CLIENTS
  // (sector order first, then displayOrder)
  // ========================================

  const allClients = useMemo(() => {
    const sectorRank = (client) => {
      const index = SECTORS.findIndex(
        (sector) => sector.id === getSectorId(client)
      );
      return index === -1 ? SECTORS.length : index;
    };

    return clients
      .map((client) => ({ ...client, _key: getClientKey(client) }))
      .sort(
        (a, b) =>
          sectorRank(a) - sectorRank(b) ||
          (a.displayOrder ?? 9999) - (b.displayOrder ?? 9999)
      );
  }, [clients]);

  // ========================================
  // SECTOR FILTERS (only sectors that have clients)
  // ========================================

  const filters = useMemo(
    () => [
      { id: "all", label: "All", count: allClients.length },
      ...SECTORS.map((sector) => ({
        id: sector.id,
        label: sector.label,
        count: allClients.filter(
          (client) => getSectorId(client) === sector.id
        ).length,
      })).filter((filter) => filter.count > 0),
    ],
    [allClients]
  );

  const visibleClients = useMemo(
    () =>
      sectorFilter === "all"
        ? allClients
        : allClients.filter(
            (client) => getSectorId(client) === sectorFilter
          ),
    [allClients, sectorFilter]
  );

  // ========================================
  // POPUP HANDLERS
  // ========================================

  const selectedIndex = visibleClients.findIndex(
    (client) => client._key === selectedKey
  );
  const selectedClient =
    selectedIndex >= 0 ? visibleClients[selectedIndex] : null;

  const openClient = useCallback((key) => setSelectedKey(key), []);
  const closeClient = useCallback(() => setSelectedKey(null), []);

  const showPrev =
    selectedIndex > 0
      ? () => setSelectedKey(visibleClients[selectedIndex - 1]._key)
      : null;

  const showNext =
    selectedIndex >= 0 && selectedIndex < visibleClients.length - 1
      ? () => setSelectedKey(visibleClients[selectedIndex + 1]._key)
      : null;

  // ========================================
  // RETRY API
  // ========================================

  const handleRetry = () => {
    fetchClients();
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <section className="bg-background py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Page Title */}
        <Title
          title="OUR ESTEEMED CLIENTS"
          subtitle={
            loading
              ? "Loading our clients..."
              : `${clients.length} clients across government, private and international sectors`
          }
        />

        {/* Sector Filter */}
        {!loading && !error && clients.length > 0 && (
          <div className="mt-10">
            <div
              role="group"
              aria-label="Filter clients by sector"
              className="flex flex-wrap gap-2"
            >
              {filters.map((filter) => {
                const isActive = filter.id === sectorFilter;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSectorFilter(filter.id)}
                    className={`cursor-pointer border px-4 py-2 text-sm font-medium transition-colors ${focusRing} ${
                      isActive
                        ? "border-primary bg-primary text-surface"
                        : "border-border bg-surface text-body hover:border-primary hover:text-primary"
                    }`}
                  >
                    {filter.label}
                    <span className="ml-1.5 opacity-70">
                      ({filter.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <p
              className="mt-6 border-b border-border pb-4 text-sm text-muted"
              aria-live="polite"
            >
              Showing {visibleClients.length} of {clients.length} clients
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: 10 }).map((_, index) => (
              <ClientSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-12 border border-border bg-surface px-6 py-16 text-center">
            <h3 className="text-lg font-semibold text-heading">
              Unable to load clients
            </h3>

            <p className="mt-2 text-sm text-muted">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-6 cursor-pointer bg-heading px-6 py-3 text-sm font-semibold text-white transition hover:bg-secondary"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && clients.length === 0 && (
          <div className="mt-12 border border-border bg-surface px-6 py-16 text-center">
            <h3 className="text-lg font-semibold text-heading">
              No clients available
            </h3>

            <p className="mt-2 text-sm text-muted">
              Our client information will be updated soon.
            </p>
          </div>
        )}

        {/* Client Grid */}
        {!loading && !error && visibleClients.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
            {visibleClients.map((client) => (
              <ClientCard
                key={client._key}
                client={client}
                onOpen={openClient}
              />
            ))}
          </div>
        )}

      </div>

      {/* Client Details Popup */}
      {selectedClient && (
        <ClientModal
          client={selectedClient}
          position={selectedIndex + 1}
          count={visibleClients.length}
          onClose={closeClient}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </section>
  );
};

export default Clients;