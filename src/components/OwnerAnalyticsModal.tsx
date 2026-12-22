import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  Lock,
  LogOut,
  RotateCcw,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { type User } from 'firebase/auth';
import { type CategoryTheme } from '../data/clinicData';
import { OWNER_EMAIL } from '../firebase';
import {
  resetAllButtonCounts,
  TRACKED_BUTTONS,
} from '../utils/clickTracker';
import {
  buildLeadWhatsAppUrl,
  deletePromoLead,
  type PromoLeadRecord,
} from '../utils/promoLeads';

interface OwnerAnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  isOwner: boolean;
  authLoading: boolean;
  authError: string | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  clickCounts: Record<string, number>;
  statsError: string | null;
  promoLeads: PromoLeadRecord[];
  leadsError: string | null;
}

type AnalyticsTab = 'ranking' | 'categorias' | 'cidades' | 'cadastros';

const THEME_BAR_COLOR: Record<CategoryTheme, string> = {
  verde: 'bg-[#48A883]',
  rosa: 'bg-[#D67895]',
  marrom: 'bg-[#C99B74]',
  amarelo: 'bg-[#DFBC54]',
  roxo: 'bg-[#9D7AD9]',
  azul: 'bg-[#66A3DE]',
  neutro: 'bg-[#8F9A94]',
};

const THEME_DOT_COLOR: Record<CategoryTheme, string> = {
  verde: 'bg-[#63C09C]',
  rosa: 'bg-[#DE8AA4]',
  marrom: 'bg-[#D7AB86]',
  amarelo: 'bg-[#E5C45C]',
  roxo: 'bg-[#AE8EE6]',
  azul: 'bg-[#78B0E6]',
  neutro: 'bg-[#A8B0AB]',
};

export function OwnerAnalyticsModal({
  isOpen,
  onClose,
  user,
  isOwner,
  authLoading,
  authError,
  onSignIn,
  onSignOut,
  clickCounts,
  statsError,
  promoLeads,
  leadsError,
}: OwnerAnalyticsModalProps) {
  const [activeTab, setActiveTab] = useState<AnalyticsTab>('ranking');
  const [showZeroClicks, setShowZeroClicks] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);
  const [copiedLeads, setCopiedLeads] = useState(false);
  const [deletingLeadId, setDeletingLeadId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setConfirmingReset(false);
      setResetError(null);
      setCopiedLeads(false);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const rankedButtons = useMemo(() => {
    return TRACKED_BUTTONS.map((btn) => ({
      ...btn,
      count: clickCounts[btn.id] ?? 0,
    })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  }, [clickCounts]);

  const totalClicks = useMemo(
    () => rankedButtons.reduce((sum, item) => sum + item.count, 0),
    [rankedButtons]
  );

  const topButton =
    rankedButtons.length > 0 && rankedButtons[0].count > 0
      ? rankedButtons[0]
      : null;

  const categorySummary = useMemo(() => {
    const map = new Map<
      string,
      { label: string; theme: CategoryTheme; count: number }
    >();

    for (const item of rankedButtons) {
      const prev = map.get(item.categoryLabel);
      if (prev) {
        prev.count += item.count;
      } else {
        map.set(item.categoryLabel, {
          label: item.categoryLabel,
          theme: item.theme,
          count: item.count,
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [rankedButtons]);

  const citySummary = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of rankedButtons) {
      if (!item.city) continue;
      map.set(item.city, (map.get(item.city) ?? 0) + item.count);
    }

    return Array.from(map.entries())
      .map(([city, count]) => ({ city, count }))
      .sort((a, b) => b.count - a.count);
  }, [rankedButtons]);

  const visibleRanking = useMemo(() => {
    if (showZeroClicks) return rankedButtons;
    return rankedButtons.filter((item) => item.count > 0);
  }, [rankedButtons, showZeroClicks]);

  async function handleConfirmReset() {
    const idsWithDocs = Object.keys(clickCounts).filter(
      (id) => (clickCounts[id] ?? 0) > 0
    );
    if (idsWithDocs.length === 0) {
      setConfirmingReset(false);
      return;
    }

    setResetting(true);
    setResetError(null);
    try {
      await resetAllButtonCounts(idsWithDocs);
      setConfirmingReset(false);
    } catch {
      setResetError('Não foi possível zerar os contadores. Tente novamente.');
    } finally {
      setResetting(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-analytics-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#121514] border border-[#2C332F] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#222825] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#1A3329] border border-[#2F6350] flex items-center justify-center shrink-0">
              {isOwner ? (
                <BarChart3
                  className="w-4 h-4 text-[#8ED6B8]"
                  aria-hidden="true"
                />
              ) : (
                <Lock className="w-4 h-4 text-[#8ED6B8]" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <h2
                id="owner-analytics-title"
                className="text-base font-semibold text-[#F7F6F3] truncate"
              >
                {isOwner ? 'Ranking de Cliques' : 'Acesso Restrito'}
              </h2>
              <p className="text-[11px] text-[#98A29C] truncate">
                {isOwner
                  ? 'Visível apenas para você · Raras Clinic'
                  : 'Painel exclusivo da administração'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel"
            className="w-8 h-8 rounded-lg border border-[#2A302D] text-[#A8B0AB] hover:text-white hover:border-[#49544E] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {!user ? (
            <div className="py-4 text-center space-y-4">
              <p className="text-sm text-[#C7CECA] leading-relaxed">
                Entre com sua conta Google autorizada para visualizar quais
                botões e cidades estão recebendo mais cliques no seu link.
              </p>

              {authError && (
                <div className="rounded-xl border border-[#6E3434] bg-[#281414] px-4 py-3 text-xs text-[#F4B8B8] text-left">
                  {authError}
                </div>
              )}

              <button
                type="button"
                disabled={authLoading}
                onClick={() => void onSignIn()}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#21614A] hover:bg-[#29755A] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {authLoading ? 'Conectando...' : 'Entrar com Google'}
              </button>
            </div>
          ) : !isOwner ? (
            <div className="py-3 text-center space-y-4">
              <div className="w-10 h-10 mx-auto rounded-xl bg-[#2B1717] border border-[#693232] flex items-center justify-center">
                <ShieldAlert
                  className="w-5 h-5 text-[#EB9494]"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-[#F7F6F3]">
                  Conta sem permissão de acesso
                </p>
                <p className="text-xs text-[#A8B0AB] leading-relaxed">
                  Você entrou como{' '}
                  <span className="text-[#E6E8E6]">{user.email}</span>. Este
                  painel é exclusivo para a conta administradora ({OWNER_EMAIL}
                  ).
                </p>
              </div>
              <div className="flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void onSignOut()}
                  className="px-4 py-2 rounded-xl border border-[#343C38] bg-[#1A1E1C] hover:bg-[#232926] text-xs font-semibold text-[#F4F3F0] transition-colors cursor-pointer"
                >
                  Sair desta conta
                </button>
              </div>
            </div>
          ) : (
            <>
              {statsError && (
                <div className="rounded-xl border border-[#6E3434] bg-[#281414] px-4 py-3 text-xs text-[#F4B8B8]">
                  {statsError}
                </div>
              )}

              {/* Summary Strip */}
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-[#27302C] bg-[#171B19] p-3">
                  <span className="block text-[11px] font-medium text-[#98A29C]">
                    Cliques
                  </span>
                  <span className="block text-xl font-semibold text-[#F7F6F3] mt-1 tabular-nums">
                    {totalClicks}
                  </span>
                </div>

                <div className="rounded-xl border border-[#27302C] bg-[#171B19] p-3">
                  <span className="block text-[11px] font-medium text-[#98A29C]">
                    Cadastros VIP
                  </span>
                  <span className="block text-xl font-semibold text-[#F1D882] mt-1 tabular-nums">
                    {promoLeads.length}
                  </span>
                </div>

                <div className="rounded-xl border border-[#27302C] bg-[#171B19] p-3">
                  <span className="block text-[11px] font-medium text-[#98A29C]">
                    Mais clicado
                  </span>
                  <span className="block text-[11px] font-semibold text-[#9CD7BE] mt-1 leading-snug line-clamp-2">
                    {topButton
                      ? `${topButton.serviceTitle} (${topButton.count})`
                      : 'Sem cliques'}
                  </span>
                </div>
              </div>

              {/* View Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-[#0C0E0D] border border-[#222825]">
                {(
                  [
                    { id: 'ranking', label: 'Por botão' },
                    { id: 'categorias', label: 'Categorias' },
                    { id: 'cidades', label: 'Cidades' },
                    {
                      id: 'cadastros',
                      label: `Cadastros (${promoLeads.length})`,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-[#21614A] text-white'
                        : 'text-[#A8B0AB] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              {activeTab === 'ranking' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#A8B0AB]">
                      Ordenado do mais clicado para o menos clicado
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowZeroClicks((prev) => !prev)}
                      className="text-[11px] font-medium text-[#8ED6B8] hover:underline underline-offset-4 cursor-pointer shrink-0"
                    >
                      {showZeroClicks ? 'Só com cliques' : 'Mostrar todos'}
                    </button>
                  </div>

                  {visibleRanking.length === 0 ? (
                    <div className="rounded-xl border border-[#222825] bg-[#161918] p-5 text-center space-y-1.5">
                      <p className="text-sm font-medium text-[#E6E8E6]">
                        Nenhum clique registrado ainda
                      </p>
                      <p className="text-xs text-[#98A29C]">
                        Assim que clientes clicarem nos links de agendamento, o
                        ranking aparece aqui em tempo real.
                      </p>
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {visibleRanking.map((item, idx) => {
                        const pct =
                          totalClicks > 0
                            ? Math.round((item.count / totalClicks) * 100)
                            : 0;
                        const barWidth =
                          topButton && topButton.count > 0
                            ? Math.max(
                                item.count > 0 ? 6 : 0,
                                Math.round((item.count / topButton.count) * 100)
                              )
                            : 0;

                        return (
                          <li
                            key={item.id}
                            className="rounded-xl border border-[#232926] bg-[#161A18] px-3.5 py-2.5 space-y-1.5"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-2 min-w-0">
                                <span className="text-[11px] font-semibold text-[#8D9691] tabular-nums mt-0.5 w-5 shrink-0">
                                  #{idx + 1}
                                </span>
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-[#F4F3F0] leading-snug">
                                    {item.label}
                                  </p>
                                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#98A29C] mt-0.5">
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full ${THEME_DOT_COLOR[item.theme]}`}
                                      aria-hidden="true"
                                    />
                                    {item.categoryLabel}
                                  </span>
                                </div>
                              </div>

                              <div className="text-right shrink-0">
                                <span className="block text-sm font-semibold text-[#F7F6F3] tabular-nums">
                                  {item.count}
                                </span>
                                <span className="block text-[10px] text-[#98A29C] tabular-nums">
                                  {pct}%
                                </span>
                              </div>
                            </div>

                            <div className="h-1.5 rounded-full bg-[#0C0E0D] overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${THEME_BAR_COLOR[item.theme]}`}
                                style={{ width: `${barWidth}%` }}
                              />
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}

              {activeTab === 'categorias' && (
                <ul className="space-y-2">
                  {categorySummary.map((cat) => {
                    const pct =
                      totalClicks > 0
                        ? Math.round((cat.count / totalClicks) * 100)
                        : 0;
                    return (
                      <li
                        key={cat.label}
                        className="rounded-xl border border-[#232926] bg-[#161A18] px-3.5 py-3 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F3F0]">
                            <span
                              className={`w-2 h-2 rounded-full ${THEME_DOT_COLOR[cat.theme]}`}
                              aria-hidden="true"
                            />
                            {cat.label}
                          </span>
                          <span className="text-xs font-semibold text-[#F7F6F3] tabular-nums">
                            {cat.count} {cat.count === 1 ? 'clique' : 'cliques'}{' '}
                            <span className="text-[#98A29C] font-normal">
                              ({pct}%)
                            </span>
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#0C0E0D] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${THEME_BAR_COLOR[cat.theme]}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {activeTab === 'cidades' && (
                <ul className="space-y-2">
                  {citySummary.map((entry) => {
                    const totalCityClicks = citySummary.reduce(
                      (acc, item) => acc + item.count,
                      0
                    );
                    const pct =
                      totalCityClicks > 0
                        ? Math.round((entry.count / totalCityClicks) * 100)
                        : 0;

                    return (
                      <li
                        key={entry.city}
                        className="rounded-xl border border-[#232926] bg-[#161A18] px-3.5 py-3 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold text-[#F4F3F0]">
                            {entry.city}
                          </span>
                          <span className="text-xs font-semibold text-[#F7F6F3] tabular-nums">
                            {entry.count}{' '}
                            {entry.count === 1 ? 'clique' : 'cliques'}{' '}
                            <span className="text-[#98A29C] font-normal">
                              ({pct}%)
                            </span>
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#0C0E0D] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#63C09C] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {activeTab === 'cadastros' && (
                <div className="space-y-3">
                  {leadsError && (
                    <div className="rounded-xl border border-[#6E3434] bg-[#281414] px-3.5 py-2.5 text-xs text-[#F4B8B8]">
                      {leadsError}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#A8B0AB]">
                      {promoLeads.length}{' '}
                      {promoLeads.length === 1
                        ? 'pessoa cadastrada'
                        : 'pessoas cadastradas'}
                    </span>

                    {promoLeads.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const text = promoLeads
                            .map((lead) => `${lead.name} — ${lead.whatsapp}`)
                            .join('\n');
                          void navigator.clipboard?.writeText(text).then(() => {
                            setCopiedLeads(true);
                            window.setTimeout(
                              () => setCopiedLeads(false),
                              2200
                            );
                          });
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#35443D] bg-[#16211C] hover:bg-[#1E2E27] text-[11px] font-semibold text-[#9CD7BE] transition-colors cursor-pointer"
                      >
                        {copiedLeads ? (
                          <>
                            <Check
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                            <span>Lista copiada!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copiar lista</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {promoLeads.length === 0 ? (
                    <div className="rounded-xl border border-[#222825] bg-[#161918] p-5 text-center space-y-1.5">
                      <p className="text-sm font-medium text-[#E6E8E6]">
                        Nenhum cadastro recebido ainda
                      </p>
                      <p className="text-xs text-[#98A29C]">
                        Assim que clientes preencherem nome e WhatsApp no pop-up
                        de ofertas, os contatos aparecem aqui em tempo real.
                      </p>
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {promoLeads.map((lead) => {
                        const dateLabel = lead.createdAt
                          ? lead.createdAt
                              .toDate()
                              .toLocaleString('pt-BR', {
                                day: '2-digit',
                                month: '2-digit',
                                hour: '2-digit',
                                minute: '2-digit',
                              })
                          : 'Agora';

                        return (
                          <li
                            key={lead.id}
                            className="rounded-xl border border-[#232926] bg-[#161A18] px-3.5 py-3 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#F7F6F3] truncate">
                                {lead.name}
                              </p>
                              <p className="text-xs text-[#F1D882] tabular-nums mt-0.5">
                                {lead.whatsapp}
                              </p>
                              <p className="text-[10px] text-[#8D9691] mt-0.5">
                                {dateLabel}
                              </p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <a
                                href={buildLeadWhatsAppUrl(
                                  lead.whatsapp,
                                  lead.name
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1A392D] hover:bg-[#23503F] border border-[#35705A] text-[11px] font-semibold text-[#C6F0DD] hover:text-white transition-colors whitespace-nowrap"
                              >
                                <span>WhatsApp</span>
                                <ArrowUpRight
                                  className="w-3 h-3 shrink-0"
                                  aria-hidden="true"
                                />
                              </a>

                              <button
                                type="button"
                                disabled={deletingLeadId === lead.id}
                                onClick={() => {
                                  setDeletingLeadId(lead.id);
                                  void deletePromoLead(lead.id).finally(() =>
                                    setDeletingLeadId(null)
                                  );
                                }}
                                aria-label={`Remover ${lead.name}`}
                                title="Remover cadastro"
                                className="p-1.5 rounded-lg border border-[#303633] bg-[#1B1F1D] hover:border-[#7A3A3A] hover:text-[#F4B8B8] text-[#8D9691] disabled:opacity-50 transition-colors cursor-pointer"
                              >
                                <Trash2
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}

              {/* Reset & Sign Out Controls */}
              <div className="pt-3 border-t border-[#222825] space-y-3">
                {resetError && (
                  <p className="text-xs text-[#F4B8B8]">{resetError}</p>
                )}

                {confirmingReset ? (
                  <div className="rounded-xl border border-[#6E3434] bg-[#241212] p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-xs text-[#F4C7C7]">
                      Zerar todos os contadores agora? Esta ação não pode ser
                      desfeita.
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={resetting}
                        onClick={() => setConfirmingReset(false)}
                        className="px-3 py-1.5 rounded-lg border border-[#3C4440] text-xs font-medium text-[#D6DCD9] hover:text-white cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        disabled={resetting}
                        onClick={() => void handleConfirmReset()}
                        className="px-3 py-1.5 rounded-lg bg-[#9E3232] hover:bg-[#B83B3B] disabled:opacity-60 text-xs font-semibold text-white cursor-pointer"
                      >
                        {resetting ? 'Zerando...' : 'Confirmar'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={totalClicks === 0}
                      onClick={() => setConfirmingReset(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B5BDB8] hover:text-[#F4B8B8] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Zerar contadores</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void onSignOut()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#303734] bg-[#181C1A] hover:bg-[#222825] text-xs font-medium text-[#D6DCD9] hover:text-white transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Sair do modo privado</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
