import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Eye,
  EyeOff,
  LogOut,
  Sparkles,
} from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  type Timestamp,
} from 'firebase/firestore';
import { ClinicImage } from './components/ClinicImage';
import { OwnerAnalyticsModal } from './components/OwnerAnalyticsModal';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { PromoSignupModal } from './components/PromoSignupModal';
import {
  type CategoryTheme,
  CLINIC_AVATAR,
  DIRECT_LINK_GROUPS,
  type DirectLinkItem,
  type DirectSubLinkItem,
  SOCIAL_LINKS,
} from './data/clinicData';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isOwnerUser,
  OperationType,
} from './firebase';
import { recordButtonClick } from './utils/clickTracker';
import { trackSafeLinkClick } from './utils/metaPixel';
import { type PromoLeadRecord } from './utils/promoLeads';

const COOKIE_NOTICE_KEY = 'raras_clinic_cookie_notice_v1';
const PROMO_POPUP_SEEN_KEY = 'raras_clinic_promo_popup_v1';

function readInitialCookieDismissed(): boolean {
  try {
    return window.localStorage.getItem(COOKIE_NOTICE_KEY) === '1';
  } catch {
    return false;
  }
}

function hasSeenPromoPopup(): boolean {
  try {
    return window.localStorage.getItem(PROMO_POPUP_SEEN_KEY) === '1';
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
    actionBox: string;
    focus: string;
  }
> = {
  verde: {
    boxIdle:
      'bg-[#132920]/95 backdrop-blur-xs border-[#2F6350] text-[#EBF8F2] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/[0.06] hover:border-[#63C09C] hover:bg-[#19362B]',
    boxActive:
      'bg-[#21614A] border-[#72CFA9] text-white shadow-[0_8px_22px_-6px_rgba(0,0,0,0.75)]',
    boxCountIdle: 'text-[#9CD7BE]',
    boxCountActive: 'text-white/90',
    heading: 'text-[#9CD7BE]',
    card: 'bg-[#12241D]/95 backdrop-blur-xs border-[#2B5847] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] ring-1 ring-inset ring-white/[0.06] hover:border-[#63C09C] hover:bg-[#173026]',
    subContainer:
      'border-t border-[#285242] divide-y divide-[#1E3F32] bg-[#0B1712]/98',
    subItemHover: 'hover:bg-[#162D24]',
    action: 'text-[#A6DEC6]',
    actionBox:
      'bg-[#1A392D] border-[#35705A] text-[#C6F0DD] group-hover:bg-[#23503F] group-hover:border-[#63C09C] group-hover:text-white',
    focus: 'focus-visible:outline-[#63C09C]',
  },
  rosa: {
    boxIdle:
      'bg-[#2A1720]/95 backdrop-blur-xs border-[#65344A] text-[#FCEBF0] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/[0.06] hover:border-[#DE8AA4] hover:bg-[#371E2A]',
    boxActive:
      'bg-[#8E3A54] border-[#E89AB2] text-white shadow-[0_8px_22px_-6px_rgba(0,0,0,0.75)]',
    boxCountIdle: 'text-[#F0B8C9]',
    boxCountActive: 'text-white/90',
    heading: 'text-[#F0B8C9]',
    card: 'bg-[#24141B]/95 backdrop-blur-xs border-[#592E42] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] ring-1 ring-inset ring-white/[0.06] hover:border-[#DE8AA4] hover:bg-[#311B25]',
    subContainer:
      'border-t border-[#522A3C] divide-y divide-[#3F202E] bg-[#160C11]/98',
    subItemHover: 'hover:bg-[#2C1821]',
    action: 'text-[#F3C0CF]',
    actionBox:
      'bg-[#3A1E2B] border-[#733B55] text-[#F9D6E0] group-hover:bg-[#52293C] group-hover:border-[#DE8AA4] group-hover:text-white',
    focus: 'focus-visible:outline-[#DE8AA4]',
  },
  marrom: {
    boxIdle:
      'bg-[#2A1F17]/95 backdrop-blur-xs border-[#694E38] text-[#FAF0E6] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/[0.06] hover:border-[#D7AB86] hover:bg-[#38291E]',
    boxActive:
      'bg-[#875E3E] border-[#E0B794] text-white shadow-[0_8px_22px_-6px_rgba(0,0,0,0.75)]',
    boxCountIdle: 'text-[#E9CAAE]',
    boxCountActive: 'text-white/90',
    heading: 'text-[#E9CAAE]',
    card: 'bg-[#231A14]/95 backdrop-blur-xs border-[#5D4431] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] ring-1 ring-inset ring-white/[0.06] hover:border-[#D7AB86] hover:bg-[#30241B]',
    subContainer:
      'border-t border-[#543E2D] divide-y divide-[#402E21] bg-[#16100C]/98',
    subItemHover: 'hover:bg-[#2B2018]',
    action: 'text-[#EED0B5]',
    actionBox:
      'bg-[#3B2B1F] border-[#785940] text-[#F6DFC9] group-hover:bg-[#523B2A] group-hover:border-[#D7AB86] group-hover:text-white',
    focus: 'focus-visible:outline-[#D7AB86]',
  },
  amarelo: {
    boxIdle:
      'bg-[#282210]/95 backdrop-blur-xs border-[#6A5A24] text-[#FDF6D8] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/[0.06] hover:border-[#E5C45C] hover:bg-[#362E15]',
    boxActive:
      'bg-[#8A6C17] border-[#EED06E] text-white shadow-[0_8px_22px_-6px_rgba(0,0,0,0.75)]',
    boxCountIdle: 'text-[#F1D882]',
    boxCountActive: 'text-white/95',
    heading: 'text-[#F1D882]',
    card: 'bg-[#211C0E]/95 backdrop-blur-xs border-[#5E5020] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] ring-1 ring-inset ring-white/[0.06] hover:border-[#E5C45C] hover:bg-[#2E2713]',
    subContainer:
      'border-t border-[#54471C] divide-y divide-[#3F3515] bg-[#151208]/98',
    subItemHover: 'hover:bg-[#292311]',
    action: 'text-[#F5DE8E]',
    actionBox:
      'bg-[#383015] border-[#786629] text-[#FAF0C2] group-hover:bg-[#4F431D] group-hover:border-[#E5C45C] group-hover:text-white',
    focus: 'focus-visible:outline-[#E5C45C]',
  },
  roxo: {
    boxIdle:
      'bg-[#1F172B]/95 backdrop-blur-xs border-[#523B75] text-[#F3EEFD] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/[0.06] hover:border-[#AE8EE6] hover:bg-[#2A203B]',
    boxActive:
      'bg-[#543782] border-[#BCA1EE] text-white shadow-[0_8px_22px_-6px_rgba(0,0,0,0.75)]',
    boxCountIdle: 'text-[#C8B2F2]',
    boxCountActive: 'text-white/95',
    heading: 'text-[#C8B2F2]',
    card: 'bg-[#191324]/95 backdrop-blur-xs border-[#483369] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] ring-1 ring-inset ring-white/[0.06] hover:border-[#AE8EE6] hover:bg-[#241B33]',
    subContainer:
      'border-t border-[#402D5E] divide-y divide-[#312247] bg-[#110D18]/98',
    subItemHover: 'hover:bg-[#221930]',
    action: 'text-[#D0BDF5]',
    actionBox:
      'bg-[#2C2040] border-[#61458C] text-[#E4D9FA] group-hover:bg-[#3E2E59] group-hover:border-[#AE8EE6] group-hover:text-white',
    focus: 'focus-visible:outline-[#AE8EE6]',
  },
  azul: {
    boxIdle:
      'bg-[#132030]/95 backdrop-blur-xs border-[#335378] text-[#ECF4FD] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/[0.06] hover:border-[#78B0E6] hover:bg-[#192B40]',
    boxActive:
      'bg-[#235485] border-[#88BCEE] text-white shadow-[0_8px_22px_-6px_rgba(0,0,0,0.75)]',
    boxCountIdle: 'text-[#A9CEF2]',
    boxCountActive: 'text-white/95',
    heading: 'text-[#A9CEF2]',
    card: 'bg-[#101B28]/95 backdrop-blur-xs border-[#2B4869] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] ring-1 ring-inset ring-white/[0.06] hover:border-[#78B0E6] hover:bg-[#172638]',
    subContainer:
      'border-t border-[#26415E] divide-y divide-[#1D324A] bg-[#0B121B]/98',
    subItemHover: 'hover:bg-[#152435]',
    action: 'text-[#B2D4F5]',
    actionBox:
      'bg-[#1A2D42] border-[#3B618C] text-[#D2E6FA] group-hover:bg-[#24405E] group-hover:border-[#78B0E6] group-hover:text-white',
    focus: 'focus-visible:outline-[#78B0E6]',
  },
  neutro: {
    boxIdle:
      'bg-[#191C1B]/95 backdrop-blur-xs border-[#3A413D] text-[#F4F3F0] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-white/[0.06] hover:border-[#85908A] hover:bg-[#222625]',
    boxActive:
      'bg-[#323835] border-[#96A29B] text-white shadow-[0_8px_22px_-6px_rgba(0,0,0,0.75)]',
    boxCountIdle: 'text-[#B5BDB8]',
    boxCountActive: 'text-white/90',
    heading: 'text-[#B5BDB8]',
    card: 'bg-[#171A19]/95 backdrop-blur-xs border-[#363D39] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] ring-1 ring-inset ring-white/[0.06] hover:border-[#85908A] hover:bg-[#202423]',
    subContainer:
      'border-t border-[#303633] divide-y divide-[#242926] bg-[#101211]/98',
    subItemHover: 'hover:bg-[#1D211F]',
    action: 'text-[#E6E8E6]',
    actionBox:
      'bg-[#232826] border-[#48514C] text-[#F2F4F2] group-hover:bg-[#313835] group-hover:border-[#85908A] group-hover:text-white',
    focus: 'focus-visible:outline-[#B5BDB8]',
  },
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [expandedSubItemId, setExpandedSubItemId] = useState<string | null>(
    null
  );
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [analyticsOpen, setAnalyticsOpen] = useState(false);
  const [promoOpen, setPromoOpen] = useState(false);
  const [showInlineCounters, setShowInlineCounters] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [clickCounts, setClickCounts] = useState<Record<string, number>>({});
  const [statsError, setStatsError] = useState<string | null>(null);
  const [promoLeads, setPromoLeads] = useState<PromoLeadRecord[]>([]);
  const [leadsError, setLeadsError] = useState<string | null>(null);
  const [cookieDismissed, setCookieDismissed] = useState<boolean>(
    readInitialCookieDismissed
  );

  const isOwner = isOwnerUser(user);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('painel') === '1' || params.get('admin') === '1') {
      setAnalyticsOpen(true);
      return;
    }

    if (hasSeenPromoPopup()) return;

    const timer = window.setTimeout(() => {
      setPromoOpen(true);
    }, 1100);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!isOwnerUser(nextUser)) {
        setClickCounts({});
        setStatsError(null);
        setPromoLeads([]);
        setLeadsError(null);
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady || !isOwner) return;

    const statsQuery = query(collection(db, 'button_stats'), limit(100));
    const unsubscribeStats = onSnapshot(
      statsQuery,
      (snapshot) => {
        const nextCounts: Record<string, number> = {};
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (typeof data.count === 'number') {
            nextCounts[docSnap.id] = data.count;
          }
        });
        setClickCounts(nextCounts);
        setStatsError(null);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'button_stats');
        } catch {
          setStatsError(
            'Não foi possível carregar os contadores agora. Tente recarregar a página.'
          );
        }
      }
    );

    const leadsQuery = query(
      collection(db, 'promo_leads'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const unsubscribeLeads = onSnapshot(
      leadsQuery,
      (snapshot) => {
        const nextLeads: PromoLeadRecord[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (
            typeof data.name === 'string' &&
            typeof data.whatsapp === 'string'
          ) {
            nextLeads.push({
              id: docSnap.id,
              name: data.name,
              whatsapp: data.whatsapp,
              createdAt: (data.createdAt as Timestamp | null) ?? null,
            });
          }
        });
        setPromoLeads(nextLeads);
        setLeadsError(null);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'promo_leads');
        } catch {
          setLeadsError(
            'Não foi possível carregar os cadastros VIP agora. Tente recarregar a página.'
          );
        }
      }
    );

    return () => {
      unsubscribeStats();
      unsubscribeLeads();
    };
  }, [authReady, isOwner]);

  const totalOwnerClicks = useMemo(
    () => Object.values(clickCounts).reduce((sum, count) => sum + count, 0),
    [clickCounts]
  );

  const serviceCategories = DIRECT_LINK_GROUPS.filter(
    (group) => group.isServiceCategory
  );

  const visibleGroups = selectedCategory
    ? DIRECT_LINK_GROUPS.filter((group) => group.id === selectedCategory)
    : DIRECT_LINK_GROUPS.filter(
        (group) => group.id === 'localizacao-avaliacoes'
      );

  function handleCategoryClick(categoryId: string) {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
      setExpandedItemId(null);
      setExpandedSubItemId(null);
      return;
    }

    setSelectedCategory(categoryId);
    setExpandedSubItemId(null);

    const targetGroup = DIRECT_LINK_GROUPS.find(
      (group) => group.id === categoryId
    );
    if (
      targetGroup &&
      targetGroup.items.length === 1 &&
      targetGroup.items[0].subItems &&
      targetGroup.items[0].subItems.length > 0
    ) {
      setExpandedItemId(targetGroup.items[0].id);
    } else {
      setExpandedItemId(null);
    }
  }

  function handleDestinationClick(buttonId: string) {
    trackSafeLinkClick(buttonId);
    void recordButtonClick(buttonId);
  }

  function getSubItemClickTotal(sub: DirectSubLinkItem): number {
    if (sub.cityLinks && sub.cityLinks.length > 0) {
      return sub.cityLinks.reduce(
        (sum, cityLink) => sum + (clickCounts[cityLink.id] ?? 0),
        0
      );
    }
    return clickCounts[sub.id] ?? 0;
  }

  function getItemClickTotal(item: DirectLinkItem): number {
    if (item.subItems && item.subItems.length > 0) {
      return item.subItems.reduce(
        (sum, sub) => sum + getSubItemClickTotal(sub),
        0
      );
    }
    return clickCounts[item.id] ?? 0;
  }

  function getCategoryClickTotal(groupId: string): number {
    const group = DIRECT_LINK_GROUPS.find((entry) => entry.id === groupId);
    if (!group) return 0;
    return group.items.reduce((sum, item) => sum + getItemClickTotal(item), 0);
  }

  async function handleOwnerSignIn() {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError(null);
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          `Este domínio (${window.location.hostname}) precisa ser adicionado em Domínios Autorizados no Firebase Authentication para fazer login por aqui.`
        );
      } else {
        setAuthError(
          'Não foi possível concluir o login com o Google. Tente novamente.'
        );
      }
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleOwnerSignOut() {
    setAuthError(null);
    try {
      await signOut(auth);
      setAnalyticsOpen(false);
    } catch {
      setAuthError('Não foi possível sair da conta.');
    }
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
    <div className="relative min-h-screen text-[#F4F3F0] flex flex-col isolate">
      {/* Black & Gold Marble Background Layer with Measured Readability Scrim */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none bg-[#0A0B0A]"
      >
        <img
          src="/assets/aistudio/istockphoto-1140850149-612x612_2248ec4d.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080908]/45 via-[#080908]/60 to-[#080908]/80" />
      </div>

      <main
        className={`flex-1 w-full max-w-[540px] mx-auto px-4 sm:px-6 pt-9 sm:pt-12 ${
          cookieDismissed ? 'pb-14 sm:pb-16' : 'pb-24 sm:pb-24'
        }`}
      >
        {/* Owner-only Private Analytics Bar (hidden from all visitors) */}
        {isOwner && (
          <div className="mb-6 rounded-xl border border-[#2F6350] bg-[#10211A]/95 backdrop-blur-xs px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.75)]">
            <div className="flex items-center gap-2 min-w-0">
              <BarChart3
                className="w-4 h-4 text-[#8ED6B8] shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold text-[#EBF8F2] truncate">
                Só você vê ·{' '}
                <span className="tabular-nums text-[#9CD7BE]">
                  {totalOwnerClicks}{' '}
                  {totalOwnerClicks === 1 ? 'clique' : 'cliques'}
                </span>
                {' · '}
                <span className="tabular-nums text-[#F1D882]">
                  {promoLeads.length}{' '}
                  {promoLeads.length === 1 ? 'cadastro' : 'cadastros'}
                </span>
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAnalyticsOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-[#21614A] hover:bg-[#29755A] text-[11px] font-semibold text-white transition-colors cursor-pointer"
              >
                Ver ranking
              </button>
              <button
                type="button"
                onClick={() => setShowInlineCounters((prev) => !prev)}
                aria-label={
                  showInlineCounters
                    ? 'Ocultar números nos botões'
                    : 'Mostrar números nos botões'
                }
                title={
                  showInlineCounters
                    ? 'Ocultar números nos botões'
                    : 'Mostrar números nos botões'
                }
                className="p-1.5 rounded-lg border border-[#2F6350] bg-[#142B22] hover:bg-[#1B3A2E] text-[#A6DEC6] hover:text-white transition-colors cursor-pointer"
              >
                {showInlineCounters ? (
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => void handleOwnerSignOut()}
                aria-label="Sair do modo privado"
                title="Sair do modo privado"
                className="p-1.5 rounded-lg border border-[#2F6350] bg-[#142B22] hover:bg-[#1B3A2E] text-[#A6DEC6] hover:text-white transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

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

          <p className="text-xs sm:text-sm font-medium text-[#D6CEC2] mt-1 tracking-[0.01em]">
            Unidades em Palmas, Paraíso e Porto Nacional
          </p>

          <p className="text-sm text-[#B8C0BB] mt-2 tracking-[0.01em]">
            {selectedCategory
              ? 'Escolha o serviço e a cidade que deseja!'
              : 'Selecione uma categoria abaixo para agendar'}
          </p>

          {/* 5 Colored Category Selector Cards (hidden while inside a selected category) */}
          {!selectedCategory ? (
            <nav
              aria-label="Categorias de procedimentos e cursos"
              className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {serviceCategories.map((category, index) => {
                const styles = THEME_STYLES[category.theme];
                const count = category.displayCount ?? category.items.length;
                const singular = category.itemUnitSingular ?? 'serviço';
                const plural = category.itemUnitPlural ?? 'serviços';
                const isOddLast =
                  serviceCategories.length % 2 === 1 &&
                  index === serviceCategories.length - 1;

                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-expanded={false}
                    onClick={() => handleCategoryClick(category.id)}
                    className={`min-h-[72px] sm:min-h-[68px] px-3 sm:px-2.5 py-3 rounded-xl border text-center flex flex-col items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isOddLast ? 'col-span-2 sm:col-span-1' : ''
                    } ${styles.focus} ${styles.boxIdle}`}
                  >
                    <span className="inline-flex items-center gap-1 text-[15px] sm:text-sm font-semibold leading-tight tracking-[0.01em] whitespace-nowrap">
                      <span>{category.shortLabel}</span>
                      <ChevronDown
                        className="w-3.5 h-3.5 shrink-0 opacity-80"
                        aria-hidden="true"
                      />
                    </span>
                    <span
                      className={`text-[11px] mt-1 tabular-nums whitespace-nowrap ${styles.boxCountIdle}`}
                    >
                      {count} {count === 1 ? singular : plural}
                    </span>
                    {isOwner && showInlineCounters && (
                      <span className="mt-1.5 text-[10px] font-semibold tabular-nums text-white/90 bg-black/35 border border-white/15 rounded px-1.5 py-0.5 leading-none">
                        {getCategoryClickTotal(category.id)} clq
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          ) : (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(null);
                  setExpandedItemId(null);
                  setExpandedSubItemId(null);
                }}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl border border-[#363D39] bg-[#161918]/95 hover:bg-[#202523] hover:border-[#6E7A73] text-xs font-semibold text-[#E8ECEA] hover:text-white shadow-[0_6px_18px_-6px_rgba(0,0,0,0.65)] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Voltar às categorias</span>
              </button>
            </div>
          )}
        </header>

        {/* Direct Procedure Links */}
        <div className="mt-6 space-y-6">
          {!selectedCategory && (
            <section aria-labelledby="group-ofertas-vip">
              <h2
                id="group-ofertas-vip"
                className="font-sans text-xs font-semibold tracking-[0.01em] px-1 mb-2.5 text-[#F1D882]"
              >
                Lista VIP
              </h2>
              <button
                type="button"
                onClick={() => {
                  void recordButtonClick('promo-cadastro-abrir');
                  setPromoOpen(true);
                }}
                className="group w-full min-h-[60px] px-4 sm:px-5 py-3.5 rounded-xl border bg-[#211C0E]/95 backdrop-blur-xs border-[#6A5A24] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.7)] ring-1 ring-inset ring-white/[0.06] hover:border-[#E5C45C] hover:bg-[#2E2713] text-left text-[#FDF6D8] flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C45C]"
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-[15px] font-semibold leading-snug tracking-[0.01em]">
                    <Sparkles
                      className="w-4 h-4 text-[#F0D173] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Cadastre aqui para receber ofertas</span>
                  </span>
                  <span className="block text-xs text-[#D6C99E] mt-0.5">
                    Promoções e procedimentos exclusivos no WhatsApp
                  </span>
                </span>

                <span className="flex items-center gap-2 shrink-0">
                  {isOwner && showInlineCounters && (
                    <span
                      title="Cliques acumulados"
                      className="px-2 py-1 rounded-md bg-black/45 border border-white/15 text-[11px] font-semibold tabular-nums text-[#E6F4EC] whitespace-nowrap"
                    >
                      {clickCounts['promo-cadastro-abrir'] ?? 0}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border bg-[#383015] border-[#786629] text-[#FAF0C2] group-hover:bg-[#4F431D] group-hover:border-[#E5C45C] group-hover:text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150">
                    <span>Cadastrar</span>
                  </span>
                </span>
              </button>
            </section>
          )}

          {visibleGroups.map((group) => {
            const styles = THEME_STYLES[group.theme];

            return (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <h2
                  id={`group-${group.id}`}
                  className={`font-sans text-xs font-semibold tracking-[0.01em] px-1 mb-2.5 ${styles.heading}`}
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
                            onClick={() => {
                              setExpandedItemId((prev) =>
                                prev === item.id ? null : item.id
                              );
                              setExpandedSubItemId(null);
                            }}
                            className={`group w-full min-h-[58px] px-4 sm:px-5 py-3.5 text-left text-[#F7F6F3] flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${styles.focus}`}
                          >
                            <span className="min-w-0">
                              <span className="block text-[15px] font-semibold leading-snug tracking-[0.01em]">
                                {item.title}
                              </span>
                              {item.hint && (
                                <span className="block text-xs text-[#B5BDB8] mt-0.5">
                                  {item.hint}
                                </span>
                              )}
                            </span>

                            <span className="flex items-center gap-2 shrink-0">
                              {isOwner && showInlineCounters && (
                                <span
                                  title="Cliques acumulados"
                                  className="px-2 py-1 rounded-md bg-black/45 border border-white/15 text-[11px] font-semibold tabular-nums text-[#E6F4EC] whitespace-nowrap"
                                >
                                  {getItemClickTotal(item)}
                                </span>
                              )}
                              <span
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${styles.actionBox}`}
                              >
                                <span>
                                  {isExpanded ? 'Ocultar' : item.actionLabel}
                                </span>
                                <ChevronDown
                                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </span>
                            </span>
                          </button>

                          {isExpanded && (
                            <div className={styles.subContainer}>
                              {item.subItems.map((sub) => {
                                if (sub.cityLinks && sub.cityLinks.length > 0) {
                                  const isSubExpanded =
                                    expandedSubItemId === sub.id;

                                  return (
                                    <div key={sub.id}>
                                      <button
                                        type="button"
                                        aria-expanded={isSubExpanded}
                                        onClick={() =>
                                          setExpandedSubItemId((prev) =>
                                            prev === sub.id ? null : sub.id
                                          )
                                        }
                                        className={`group w-full min-h-[52px] px-4 sm:px-5 py-3 text-left text-[#F4F3F0] flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${styles.subItemHover} ${styles.focus}`}
                                      >
                                        <span className="text-sm font-medium leading-snug tracking-[0.01em]">
                                          {sub.title}
                                        </span>
                                        <span className="flex items-center gap-2 shrink-0">
                                          {isOwner && showInlineCounters && (
                                            <span
                                              title="Cliques acumulados"
                                              className="px-1.5 py-0.5 rounded bg-black/50 border border-white/15 text-[11px] font-semibold tabular-nums text-[#E6F4EC]"
                                            >
                                              {getSubItemClickTotal(sub)}
                                            </span>
                                          )}
                                          <span
                                            className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${styles.action}`}
                                          >
                                            <span>
                                              {isSubExpanded
                                                ? 'Ocultar'
                                                : 'Escolher cidade'}
                                            </span>
                                            <ChevronDown
                                              className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                                                isSubExpanded
                                                  ? 'rotate-180'
                                                  : ''
                                              }`}
                                              aria-hidden="true"
                                            />
                                          </span>
                                        </span>
                                      </button>

                                      {isSubExpanded && (
                                        <div className="bg-[#070B10] border-t border-[#1F354D] divide-y divide-[#16273B]">
                                          {sub.cityLinks.map((cityLink) => (
                                            <a
                                              key={cityLink.id}
                                              href={cityLink.href}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              onClick={() =>
                                                handleDestinationClick(
                                                  cityLink.id
                                                )
                                              }
                                              className={`group w-full min-h-[48px] pl-7 pr-4 sm:pl-8 sm:pr-5 py-2.5 text-[#E8F2FC] flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${styles.subItemHover} ${styles.focus}`}
                                            >
                                              <span className="text-xs sm:text-sm font-medium tracking-[0.01em]">
                                                {cityLink.city}
                                              </span>
                                              <span className="flex items-center gap-2 shrink-0">
                                                {isOwner &&
                                                  showInlineCounters && (
                                                    <span
                                                      title="Cliques nesta cidade"
                                                      className="px-1.5 py-0.5 rounded bg-black/50 border border-white/15 text-[11px] font-semibold tabular-nums text-[#E6F4EC]"
                                                    >
                                                      {clickCounts[
                                                        cityLink.id
                                                      ] ?? 0}
                                                    </span>
                                                  )}
                                                <span
                                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${styles.actionBox}`}
                                                >
                                                  <span>Saiba mais</span>
                                                  <ArrowUpRight
                                                    className="w-3.5 h-3.5 shrink-0"
                                                    aria-hidden="true"
                                                  />
                                                </span>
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
                                    key={sub.id}
                                    href={sub.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                      handleDestinationClick(sub.id)
                                    }
                                    className={`group w-full min-h-[52px] px-4 sm:px-5 py-3 text-[#F4F3F0] flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${styles.subItemHover} ${styles.focus}`}
                                  >
                                    <span className="text-sm font-medium tracking-[0.01em]">
                                      {sub.title}
                                    </span>
                                    <span className="flex items-center gap-2 shrink-0">
                                      {isOwner && showInlineCounters && (
                                        <span
                                          title="Cliques nesta cidade"
                                          className="px-1.5 py-0.5 rounded bg-black/50 border border-white/15 text-[11px] font-semibold tabular-nums text-[#E6F4EC]"
                                        >
                                          {clickCounts[sub.id] ?? 0}
                                        </span>
                                      )}
                                      <span
                                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${styles.actionBox}`}
                                      >
                                        <span>{sub.actionLabel}</span>
                                        <ArrowUpRight
                                          className="w-3.5 h-3.5 shrink-0"
                                          aria-hidden="true"
                                        />
                                      </span>
                                    </span>
                                  </a>
                                );
                              })}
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
                        onClick={() => handleDestinationClick(item.id)}
                        className={`group w-full min-h-[58px] px-4 sm:px-5 py-3.5 rounded-xl border text-[#F7F6F3] flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${styles.focus} ${styles.card}`}
                      >
                        <span className="min-w-0">
                          <span className="block text-[15px] font-semibold leading-snug tracking-[0.01em]">
                            {item.title}
                          </span>
                          {item.hint && (
                            <span className="block text-xs text-[#B5BDB8] mt-0.5">
                              {item.hint}
                            </span>
                          )}
                        </span>

                        <span className="flex items-center gap-2 shrink-0">
                          {isOwner && showInlineCounters && (
                            <span
                              title="Cliques acumulados"
                              className="px-2 py-1 rounded-md bg-black/45 border border-white/15 text-[11px] font-semibold tabular-nums text-[#E6F4EC] whitespace-nowrap"
                            >
                              {clickCounts[item.id] ?? 0}
                            </span>
                          )}
                          <span
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${styles.actionBox}`}
                          >
                            <span>{item.actionLabel}</span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          </span>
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
          <div className="flex items-center justify-center gap-6 text-xs font-medium">
            {SOCIAL_LINKS.map((social) => {
              const socialId = `social-${social.label.toLowerCase()}`;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleDestinationClick(socialId)}
                  className="inline-flex items-center gap-1 text-[#E6E8E6] underline underline-offset-4 decoration-[#4D5550] hover:text-white hover:decoration-white transition-colors whitespace-nowrap"
                >
                  <span>{social.label}</span>
                  {isOwner && showInlineCounters && (
                    <span className="no-underline text-[11px] font-semibold tabular-nums text-[#9CD7BE]">
                      ({clickCounts[socialId] ?? 0})
                    </span>
                  )}
                  <ArrowUpRight
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>

          <p className="text-[11px] text-[#8D9691]">
            Raras Clinic Academy ·{' '}
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="underline underline-offset-2 text-[#A8B0AB] hover:text-[#F4F3F0] transition-colors cursor-pointer"
            >
              Política de Privacidade
            </button>{' '}
            ·{' '}
            <button
              type="button"
              onClick={() => setAnalyticsOpen(true)}
              className="underline underline-offset-2 text-[#8D9691] hover:text-[#F4F3F0] transition-colors cursor-pointer"
            >
              {isOwner ? 'Ranking de Cliques' : 'Acesso restrito'}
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

      <PromoSignupModal
        isOpen={promoOpen}
        onClose={() => {
          setPromoOpen(false);
          try {
            window.localStorage.setItem(PROMO_POPUP_SEEN_KEY, '1');
          } catch {
            // Ignore storage errors in private browsing modes
          }
        }}
        onSuccess={() => {
          try {
            window.localStorage.setItem(PROMO_POPUP_SEEN_KEY, '1');
          } catch {
            // Ignore storage errors in private browsing modes
          }
        }}
      />

      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      <OwnerAnalyticsModal
        isOpen={analyticsOpen}
        onClose={() => setAnalyticsOpen(false)}
        user={user}
        isOwner={isOwner}
        authLoading={authLoading}
        authError={authError}
        onSignIn={handleOwnerSignIn}
        onSignOut={handleOwnerSignOut}
        clickCounts={clickCounts}
        statsError={statsError}
        promoLeads={promoLeads}
        leadsError={leadsError}
      />
    </div>
  );
}
