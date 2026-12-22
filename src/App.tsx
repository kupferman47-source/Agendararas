import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { ClinicImage } from './components/ClinicImage';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import {
  type CategoryTheme,
  CLINIC_AVATAR,
  DIRECT_LINK_GROUPS,
  SOCIAL_LINKS,
} from './data/clinicData';
import { trackSafeLinkClick } from './utils/metaPixel';

const COOKIE_NOTICE_KEY = 'raras_clinic_cookie_notice_v1';

function readInitialCookieDismissed(): boolean {
  try {
    return window.localStorage.getItem(COOKIE_NOTICE_KEY) === '1';
  } catch {
    return false;
  }
}

const THEME_STYLES: Record<
  CategoryTheme,
  {
    boxIdle: string;
    boxActive: string;
    boxCountIdle: string;
    boxCountActive: string;
    heading: string;
    card: string;
    subContainer: string;
    subItemHover: string;
    action: string;
    focus: string;
  }
> = {
  verde: {
    boxIdle:
      'bg-[#10201A] border-[#23473A] text-[#E1F3EB] hover:border-[#4EA684] hover:bg-[#152B23]',
    boxActive: 'bg-[#1F5944] border-[#4EA684] text-white',
    boxCountIdle: 'text-[#8EC9B2]',
    boxCountActive: 'text-white/85',
    heading: 'text-[#8EC9B2]',
    card: 'bg-[#0F1B16] border-[#1F3D32] hover:border-[#4EA684] hover:bg-[#14261F]',
    subContainer: 'border-t border-[#1F3D32] divide-y divide-[#193228] bg-[#0B1411]',
    subItemHover: 'hover:bg-[#14261F]',
    action: 'text-[#8EC9B2]',
    focus: 'focus-visible:outline-[#4EA684]',
  },
  rosa: {
    boxIdle:
      'bg-[#221319] border-[#4A2736] text-[#F6E0E7] hover:border-[#C7728C] hover:bg-[#2E1A22]',
    boxActive: 'bg-[#82364E] border-[#C7728C] text-white',
    boxCountIdle: 'text-[#E5A9BC]',
    boxCountActive: 'text-white/85',
    heading: 'text-[#E5A9BC]',
    card: 'bg-[#1B1015] border-[#3F222E] hover:border-[#C7728C] hover:bg-[#26161D]',
    subContainer: 'border-t border-[#3F222E] divide-y divide-[#321B25] bg-[#140B0F]',
    subItemHover: 'hover:bg-[#26161D]',
    action: 'text-[#E5A9BC]',
    focus: 'focus-visible:outline-[#C7728C]',
  },
  marrom: {
    boxIdle:
      'bg-[#221913] border-[#4D3929] text-[#F4E6D9] hover:border-[#C29570] hover:bg-[#2D2119]',
    boxActive: 'bg-[#7D573A] border-[#C29570] text-white',
    boxCountIdle: 'text-[#DFBE9F]',
    boxCountActive: 'text-white/85',
    heading: 'text-[#DFBE9F]',
    card: 'bg-[#1A1410] border-[#423124] hover:border-[#C29570] hover:bg-[#251C16]',
    subContainer: 'border-t border-[#423124] divide-y divide-[#34261C] bg-[#130E0B]',
    subItemHover: 'hover:bg-[#251C16]',
    action: 'text-[#DFBE9F]',
    focus: 'focus-visible:outline-[#C29570]',
  },
  amarelo: {
    boxIdle:
      'bg-[#211D0E] border-[#4F431B] text-[#FAF0C8] hover:border-[#D4B248] hover:bg-[#2C2612]',
    boxActive: 'bg-[#7C6115] border-[#DEC05A] text-white',
    boxCountIdle: 'text-[#E8CE74]',
    boxCountActive: 'text-white/90',
    heading: 'text-[#E8CE74]',
    card: 'bg-[#19160C] border-[#423818] hover:border-[#D4B248] hover:bg-[#241F10]',
    subContainer: 'border-t border-[#423818] divide-y divide-[#342C13] bg-[#131008]',
    subItemHover: 'hover:bg-[#241F10]',
    action: 'text-[#E8CE74]',
    focus: 'focus-visible:outline-[#D4B248]',
  },
  neutro: {
    boxIdle:
      'bg-[#141615] border-[#2A2F2C] text-[#F4F3F0] hover:border-[#6A736E] hover:bg-[#1C1F1E]',
    boxActive: 'bg-[#2A2F2C] border-[#7D8782] text-white',
    boxCountIdle: 'text-[#A6AEA9]',
    boxCountActive: 'text-white/85',
    heading: 'text-[#A6AEA9]',
    card: 'bg-[#131514] border-[#262B28] hover:border-[#6A736E] hover:bg-[#1B1E1D]',
    subContainer: 'border-t border-[#262B28] divide-y divide-[#1E2220] bg-[#0E100F]',
    subItemHover: 'hover:bg-[#1B1E1D]',
    action: 'text-[#E6E8E6]',
    focus: 'focus-visible:outline-[#A6AEA9]',
  },
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [cookieDismissed, setCookieDismissed] = useState<boolean>(
    readInitialCookieDismissed
  );

  const serviceCategories = DIRECT_LINK_GROUPS.filter(
    (group) => group.isServiceCategory
  );

  const visibleGroups = selectedCategory
    ? DIRECT_LINK_GROUPS.filter(
        (group) =>
          group.id === selectedCategory || group.id === 'localizacao-avaliacoes'
      )
    : DIRECT_LINK_GROUPS;

  function handleCategoryClick(categoryId: string) {
    setSelectedCategory((prev) => (prev === categoryId ? null : categoryId));
  }

  function handleDismissCookieNotice() {
    setCookieDismissed(true);
    try {
      window.localStorage.setItem(COOKIE_NOTICE_KEY, '1');
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0B0A] text-[#F4F3F0] flex flex-col">
      <main
        className={`flex-1 w-full max-w-[540px] mx-auto px-4 sm:px-6 pt-9 sm:pt-12 ${
          cookieDismissed ? 'pb-14 sm:pb-16' : 'pb-24 sm:pb-24'
        }`}
      >
        {/* Brand Header */}
        <header className="text-center">
          <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full overflow-hidden border border-[#3E352B] bg-[#181614]">
            <ClinicImage
              src={CLINIC_AVATAR}
              alt="Logo Raras Clinic"
              className="w-full h-full object-cover"
              fallbackLabel="RC"
            />
          </div>

          <h1 className="font-display text-4xl sm:text-[2.65rem] leading-tight font-semibold tracking-[0.01em] text-[#F7F5F0] mt-3.5">
            Raras Clinic
          </h1>

          <p className="text-sm text-[#A8B0AB] mt-1.5 tracking-[0.01em]">
            Escolha o serviço e a cidade que deseja!
          </p>

          {/* 4 Colored Category Shortcut Boxes */}
          <nav
            aria-label="Categorias de procedimentos"
            className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5"
          >
            {serviceCategories.map((category) => {
              const styles = THEME_STYLES[category.theme];
              const isActive = selectedCategory === category.id;
              const count = category.items.length;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`min-h-[62px] px-3 py-2.5 rounded-xl border text-center flex flex-col items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${styles.focus} ${
                    isActive ? styles.boxActive : styles.boxIdle
                  }`}
                >
                  <span className="text-sm font-semibold leading-tight tracking-[0.01em] whitespace-nowrap">
                    {category.shortLabel}
                  </span>
                  <span
                    className={`text-[11px] mt-0.5 tabular-nums whitespace-nowrap ${
                      isActive ? styles.boxCountActive : styles.boxCountIdle
                    }`}
                  >
                    {count} {count === 1 ? 'serviço' : 'serviços'}
                  </span>
                </button>
              );
            })}
          </nav>

          {selectedCategory && (
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className="mt-3 text-xs font-medium text-[#A8B0AB] hover:text-[#F4F3F0] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Mostrar todas as categorias
            </button>
          )}
        </header>

        {/* Direct Procedure Links */}
        <div className="mt-7 space-y-6">
          {visibleGroups.map((group) => {
            const styles = THEME_STYLES[group.theme];

            return (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <h2
                  id={`group-${group.id}`}
                  className={`font-sans text-xs font-semibold tracking-[0.01em] px-1 mb-2 ${styles.heading}`}
                >
                  {group.label}
                </h2>

                <div className="space-y-2">
                  {group.items.map((item) => {
                    if (item.subItems && item.subItems.length > 0) {
                      const isExpanded = expandedItemId === item.id;

                      return (
                        <div
                          key={item.id}
                          className={`rounded-xl border overflow-hidden transition-colors duration-150 ${styles.card}`}
                        >
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setExpandedItemId((prev) =>
                                prev === item.id ? null : item.id
                              )
                            }
                            className={`w-full min-h-[54px] px-4 sm:px-5 py-3 text-left text-[#F4F3F0] flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${styles.focus}`}
                          >
                            <span className="min-w-0">
                              <span className="block text-[15px] font-medium leading-snug tracking-[0.01em]">
                                {item.title}
                              </span>
                              {item.hint && (
                                <span className="block text-xs text-[#A8B0AB] mt-0.5">
                                  {item.hint}
                                </span>
                              )}
                            </span>

                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${styles.action}`}
                            >
                              <span>
                                {isExpanded ? 'Ocultar' : item.actionLabel}
                              </span>
                              <ChevronDown
                                className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </span>
                          </button>

                          {isExpanded && (
                            <div className={styles.subContainer}>
                              {item.subItems.map((sub) => (
                                <a
                                  key={sub.id}
                                  href={sub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => trackSafeLinkClick(sub.id)}
                                  className={`group w-full min-h-[50px] px-4 sm:px-5 py-3 text-[#F4F3F0] flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${styles.subItemHover} ${styles.focus}`}
                                >
                                  <span className="text-sm font-medium tracking-[0.01em]">
                                    {sub.title}
                                  </span>
                                  <span
                                    className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform duration-150 ${styles.action}`}
                                  >
                                    <span>{sub.actionLabel}</span>
                                    <ArrowUpRight
                                      className="w-4 h-4 shrink-0"
                                      aria-hidden="true"
                                    />
                                  </span>
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }

                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackSafeLinkClick(item.id)}
                        className={`group w-full min-h-[54px] px-4 sm:px-5 py-3 rounded-xl border text-[#F4F3F0] flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${styles.focus} ${styles.card}`}
                      >
                        <span className="min-w-0">
                          <span className="block text-[15px] font-medium leading-snug tracking-[0.01em]">
                            {item.title}
                          </span>
                          {item.hint && (
                            <span className="block text-xs text-[#A8B0AB] mt-0.5">
                              {item.hint}
                            </span>
                          )}
                        </span>

                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform duration-150 ${styles.action}`}
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowUpRight
                            className="w-4 h-4 shrink-0"
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Quiet Social & Privacy Footer */}
        <footer className="mt-10 pt-6 border-t border-[#1F2321] text-center space-y-3">
          <div className="flex items-center justify-center gap-6 text-xs font-medium text-[#A8B0AB]">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4F3F0] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                {social.label}
              </a>
            ))}
          </div>

          <p className="text-[11px] text-[#838C87]">
            Raras Clinic · Paraíso do Tocantins, TO ·{' '}
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="underline underline-offset-2 hover:text-[#F4F3F0] transition-colors cursor-pointer"
            >
              Política de Privacidade
            </button>
          </p>
        </footer>
      </main>

      {/* Discreet LGPD / Cookie Notice Bar */}
      {!cookieDismissed && (
        <div
          role="region"
          aria-label="Aviso de cookies e privacidade"
          className="fixed bottom-0 inset-x-0 z-40 bg-[#131514]/95 backdrop-blur-sm border-t border-[#262B28] px-4 py-2.5"
        >
          <div className="max-w-[540px] mx-auto flex items-center justify-between gap-3">
            <p className="text-[11px] sm:text-xs text-[#A8B0AB] leading-snug">
              Usamos cookies para melhorar sua experiência.{' '}
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="underline underline-offset-2 text-[#F4F3F0] hover:text-[#8EC9B2] cursor-pointer"
              >
                Saiba mais
              </button>
            </p>
            <button
              type="button"
              onClick={handleDismissCookieNotice}
              className="min-h-[36px] px-3.5 py-1.5 bg-[#1F5944] hover:bg-[#276E54] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      )}

      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
