import { useEffect, useRef, useState } from 'react';
import { Bookmark, Bell, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import type { FilterState, SavedFilterNearby } from '../types';
import { buildDefaultAlertName } from '../lib/alerts';
import { extractFirstName } from '../lib/whatsappTemplates';
import { FilterSidebar, type FilterFacetCounts } from './FilterSidebar';

interface OnboardingSnapshot {
  filters: FilterState;
  operations: string[];
  propertyTypes: string[];
  hideNoAnswer: boolean;
  hideRejected: boolean;
}

interface PremiumFiltersOnboardingModalProps {
  open: boolean;
  draftFilters: FilterState;
  onChangeFilters: (next: FilterState) => void;
  selectedOperations: string[];
  onChangeOperations: (next: string[]) => void;
  selectedPropertyTypes: string[];
  onChangePropertyTypes: (next: string[]) => void;
  onResetFilters: () => void;
  provinces: string[];
  cities: string[];
  neighborhoods: string[];
  portals?: string[];
  showPortalFilter?: boolean;
  roomOptions?: string[];
  bathroomOptions?: string[];
  areaRangeOptions?: string[];
  featureOptions?: string[];
  availableDates: string[];
  favoritesCount: number;
  repeatedOwnersCount?: number;
  facetCounts: FilterFacetCounts;
  draftHideNoAnswer: boolean;
  onDraftHideNoAnswerChange: (next: boolean) => void;
  draftHideRejected: boolean;
  onDraftHideRejectedChange: (next: boolean) => void;
  nearbyFilter?: SavedFilterNearby | null;
  nearbyStatus?: 'idle' | 'locating' | 'error';
  nearbyError?: string | null;
  onRequestNearby?: (radiusKm?: number) => void;
  onSelectManualNearby?: (zoneQuery: string, radiusKm?: number) => boolean | void;
  onChangeNearbyRadius?: (radiusKm: number) => void;
  onClearNearby?: () => void;
  userEmail: string;
  userDisplayName?: string;
  alertsAvailable: boolean;
  onSaveAndApply: (payload: {
    filters: FilterState;
    selectedOperations: string[];
    selectedPropertyTypes: string[];
    filterName: string;
    createAlert: boolean;
    alertEmail: string;
  }) => void;
  onSkip: (snapshot: OnboardingSnapshot | null) => void;
}

export function PremiumFiltersOnboardingModal({
  open,
  draftFilters,
  onChangeFilters,
  selectedOperations,
  onChangeOperations,
  selectedPropertyTypes,
  onChangePropertyTypes,
  onResetFilters,
  provinces,
  cities,
  neighborhoods,
  portals = [],
  showPortalFilter = false,
  roomOptions,
  bathroomOptions,
  areaRangeOptions,
  featureOptions,
  availableDates,
  favoritesCount,
  repeatedOwnersCount = 0,
  facetCounts,
  draftHideNoAnswer,
  onDraftHideNoAnswerChange,
  draftHideRejected,
  onDraftHideRejectedChange,
  nearbyFilter = null,
  nearbyStatus = 'idle',
  nearbyError = null,
  onRequestNearby,
  onSelectManualNearby,
  onChangeNearbyRadius,
  onClearNearby,
  userEmail,
  userDisplayName = '',
  alertsAvailable,
  onSaveAndApply,
  onSkip,
}: PremiumFiltersOnboardingModalProps) {
  const [alertEmail, setAlertEmail] = useState<string>(userEmail);
  const [filterName, setFilterName] = useState<string>('');
  const snapshotRef = useRef<OnboardingSnapshot | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      snapshotRef.current = {
        filters: JSON.parse(JSON.stringify(draftFilters)) as FilterState,
        operations: [...selectedOperations],
        propertyTypes: [...selectedPropertyTypes],
        hideNoAnswer: draftHideNoAnswer,
        hideRejected: draftHideRejected,
      };
      setAlertEmail(userEmail);
      setFilterName('');
    }
    wasOpenRef.current = open;
  }, [
    open,
    draftFilters,
    selectedOperations,
    selectedPropertyTypes,
    draftHideNoAnswer,
    draftHideRejected,
    userEmail,
  ]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSkip(snapshotRef.current);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onSkip]);

  if (!open) return null;

  const matchCount = facetCounts.total;
  const rawSuggestedName = buildDefaultAlertName({
    filters: draftFilters,
    selectedOperations,
    selectedPropertyTypes,
  });
  const suggestedName =
    rawSuggestedName === 'Alerta personalizada' ? '' : rawSuggestedName;

  const handleSave = (createAlert: boolean) => {
    onSaveAndApply({
      filters: draftFilters,
      selectedOperations,
      selectedPropertyTypes,
      filterName: filterName.trim() || suggestedName || 'Mis filtros iniciales',
      createAlert,
      alertEmail: alertEmail || userEmail,
    });
  };

  const rawFirst = extractFirstName(userDisplayName);
  const firstName =
    rawFirst && !rawFirst.includes('@')
      ? rawFirst.charAt(0).toUpperCase() + rawFirst.slice(1)
      : '';

  return (
    <div
      data-testid="premium-filters-onboarding-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="premium-onboarding-title"
      className="rp-auth-backdrop fixed inset-0 z-[140] flex items-center justify-center bg-[#06143d]/65 p-3 backdrop-blur-[4px] sm:p-5"
    >
      <div className="rp-auth-pop flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#dce3ec] bg-white shadow-2xl">
        <div
          aria-hidden="true"
          className="rp-auth-energy-bar h-1.5 w-full shrink-0"
        />
        {/* Top bar */}
        <div className="flex items-start justify-between gap-3 border-b border-[#e2e8f0] bg-[#0f2342] px-5 py-4 text-white">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide text-[#fde047] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Primera visita · Tus primeros filtros</span>
            </p>
            <p
              data-testid="premium-onboarding-welcome"
              className="mt-1.5 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl"
            >
              {firstName ? (
                <>
                  ¡Bienvenid@{' '}
                  <span className="relative inline-block px-0.5">
                    <span className="rp-pum-word">{firstName}</span>
                    <span
                      aria-hidden="true"
                      className="rp-underline-draw absolute -bottom-0.5 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-[#ff4d36] via-[#ff7a00] to-[#fbbf24]"
                    />
                  </span>
                  !
                </>
              ) : (
                <>
                  ¡<span className="rp-pum-word">Bienvenid@</span>!
                </>
              )}
            </p>
            <h2
              id="premium-onboarding-title"
              className="mt-0.5 font-display text-base font-bold text-[#e2e8f0] sm:text-lg"
            >
              Configura y guarda tus primeros filtros
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#cbd5e1]">
              Elige qué buscas, dónde y tu presupuesto. Al pulsar «Guardar filtros» se añadirá a{' '}
              <strong className="text-white">Mis filtros preferidos</strong> para tenerlo siempre a
              mano; si ahora hay 0 resultados, podrás crear una alerta por correo.
            </p>
          </div>
          <button
            type="button"
            aria-label="Cerrar asistente de filtros"
            onClick={() => onSkip(snapshotRef.current)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#cbd5e1] transition-all duration-200 hover:rotate-90 hover:bg-white/15 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body — exact same FilterSidebar as Lista 1 */}
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <FilterSidebar
            embeddedInModal
            draftFilters={draftFilters}
            onChange={onChangeFilters}
            selectedOperations={selectedOperations}
            onChangeOperations={onChangeOperations}
            selectedPropertyTypes={selectedPropertyTypes}
            onChangePropertyTypes={onChangePropertyTypes}
            onApply={() => handleSave(false)}
            onHide={() => onSkip(snapshotRef.current)}
            onReset={onResetFilters}
            provinces={provinces}
            cities={cities}
            neighborhoods={neighborhoods}
            portals={portals}
            showPortalFilter={showPortalFilter}
            roomOptions={roomOptions}
            bathroomOptions={bathroomOptions}
            areaRangeOptions={areaRangeOptions}
            featureOptions={featureOptions}
            availableDates={availableDates}
            favoritesCount={favoritesCount}
            repeatedOwnersCount={repeatedOwnersCount}
            facetCounts={facetCounts}
            draftHideNoAnswer={draftHideNoAnswer}
            onDraftHideNoAnswerChange={onDraftHideNoAnswerChange}
            draftHideRejected={draftHideRejected}
            onDraftHideRejectedChange={onDraftHideRejectedChange}
            nearbyFilter={nearbyFilter}
            nearbyStatus={nearbyStatus}
            nearbyError={nearbyError}
            onRequestNearby={onRequestNearby}
            onSelectManualNearby={onSelectManualNearby}
            onChangeNearbyRadius={onChangeNearbyRadius}
            onClearNearby={onClearNearby}
          />

          {/* Zero results alert offer */}
          {matchCount === 0 && alertsAvailable && (
            <div
              data-testid="onboarding-zero-results-alert-box"
              className="rounded-xl border border-[#fcd34d] bg-[#fffbeb] px-4 py-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-sm font-extrabold text-[#92400e]">
                    <Bell className="h-4 w-4 shrink-0 text-[#b45309]" aria-hidden="true" />
                    <span>Ahora mismo hay 0 anuncios con estos filtros</span>
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#78350f]">
                    Guarda esta búsqueda como alerta y te avisaremos por correo en cuanto entren
                    anuncios similares de particulares.
                  </p>
                </div>
                <label className="block w-full shrink-0 sm:w-64">
                  <span className="text-[11px] font-bold text-[#78350f]">
                    Correo para recibir la alerta
                  </span>
                  <input
                    type="email"
                    value={alertEmail}
                    onChange={(e) => setAlertEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className="mt-1 h-9 w-full rounded-lg border border-[#fcd34d] bg-white px-3 text-xs text-[#06143d]"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions + save first filter name */}
        <div className="space-y-3 border-t border-[#e2e8f0] bg-[#f8fafc] px-5 py-3.5">
          <div className="flex flex-col gap-1.5 rounded-xl border border-[#cbd5e1] bg-white px-3 py-2.5 sm:flex-row sm:items-center sm:gap-3">
            <label
              htmlFor="onboarding-filter-name-input"
              className="flex shrink-0 items-center gap-1.5 text-xs font-extrabold text-[#06143d]"
            >
              <Bookmark className="h-3.5 w-3.5 text-[#ff4d36]" aria-hidden="true" />
              <span>Nombre de tu primer filtro</span>
            </label>
            <input
              id="onboarding-filter-name-input"
              type="text"
              data-testid="onboarding-filter-name-input"
              value={filterName}
              onChange={(e) => setFilterName(e.target.value)}
              maxLength={80}
              placeholder={suggestedName || 'Ej: Piso 2 hab. Ruzafa < 1.100 €'}
              className="h-8 min-w-0 flex-1 rounded-lg border border-[#d6dee8] bg-[#f8fafc] px-2.5 text-xs font-semibold text-[#06143d] placeholder:text-[#64748b] focus:border-[#0073b7] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span
              data-testid="onboarding-match-count"
              className={`rounded-lg px-2.5 py-1 text-xs font-extrabold tabular-nums ${
                matchCount > 0
                  ? 'bg-[#e6f7ee] text-[#0b7a4b]'
                  : 'bg-[#fef3c7] text-[#92400e]'
              }`}
            >
              {matchCount} resultado{matchCount === 1 ? '' : 's'}
            </span>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#64748b] hover:text-[#0f2342]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limpiar</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSkip(snapshotRef.current)}
              className="h-9 rounded-lg border border-[#d6dee8] bg-white px-3.5 text-xs font-bold text-[#475569] hover:bg-[#f1f5f9]"
            >
              Saltar y ver todos
            </button>
            {alertsAvailable && matchCount === 0 && (
              <button
                type="button"
                data-testid="onboarding-create-alert-btn"
                onClick={() => handleSave(true)}
                className="rp-cta-shine rp-tactile-btn inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#ff4d36] to-[#ff7a00] px-4 text-xs font-extrabold text-white shadow-[0_6px_16px_-6px_rgba(255,90,31,0.65)]"
              >
                <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Guardar y crear alerta</span>
              </button>
            )}
            <button
              type="button"
              data-testid="onboarding-save-filters-btn"
              onClick={() => handleSave(false)}
              className={`rp-tactile-btn inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-xs font-extrabold ${
                matchCount === 0 && alertsAvailable
                  ? 'border border-[#0f2342] bg-white text-[#0f2342] hover:bg-[#f1f5f9]'
                  : 'rp-cta-shine bg-gradient-to-r from-[#ff4d36] to-[#ff7a00] text-white shadow-[0_6px_16px_-6px_rgba(255,90,31,0.65)]'
              }`}
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Guardar filtros</span>
            </button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
