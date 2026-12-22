export type CategoryTheme = 'verde' | 'rosa' | 'marrom' | 'amarelo' | 'neutro';

export interface DirectLinkItem {
  id: string;
  title: string;
  hint?: string;
  href: string;
  actionLabel: string;
}

export interface DirectLinkGroup {
  id: string;
  label: string;
  shortLabel: string;
  theme: CategoryTheme;
  isServiceCategory?: boolean;
  items: DirectLinkItem[];
}

export const CLINIC_AVATAR = '/assets/raras-logo.png';

const WA_PARAISO = '5563999118424';
const WA_PODOLOGIA_REGIONAL = '5563976011741';

function waLink(phone: string, text: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export const DIRECT_LINK_GROUPS: DirectLinkGroup[] = [
  {
    id: 'podologia',
    label: 'Podologia (Cuidado dos Pés)',
    shortLabel: 'Podologia',
    theme: 'verde',
    isServiceCategory: true,
    items: [
      {
        id: 'podologia-paraiso',
        title: 'Podologia — Paraíso (TO)',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário de Podologia em Paraíso do Tocantins.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'podologia-palmas',
        title: 'Podologia — Palmas (TO)',
        href: waLink(
          WA_PODOLOGIA_REGIONAL,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário com a podóloga em Palmas.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'podologia-porto-nacional',
        title: 'Podologia — Porto Nacional (TO)',
        href: waLink(
          WA_PODOLOGIA_REGIONAL,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário com a podóloga em Porto Nacional.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'remocao-calosidades',
        title: 'Spa dos Pés e Calosidades',
        hint: 'Com vela hidratante',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para o Spa dos Pés e Remoção de Calosidades com Vela Hidratante.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'verruga-plantar',
        title: 'Verruga Plantar (Olho de Peixe)',
        href: waLink(
          WA_PODOLOGIA_REGIONAL,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Remoção de Verruga Plantar.'
        ),
        actionLabel: 'Agendar',
      },
    ],
  },
  {
    id: 'rosto',
    label: 'Rosto',
    shortLabel: 'Rosto',
    theme: 'rosa',
    isServiceCategory: true,
    items: [
      {
        id: 'limpeza-de-pele',
        title: 'Limpeza de Pele',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Limpeza de Pele.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'dermaplaning',
        title: 'Dermaplaning',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Dermaplaning.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'design-sobrancelhas',
        title: 'Design de Sobrancelhas',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Design de Sobrancelhas.'
        ),
        actionLabel: 'Agendar',
      },
    ],
  },
  {
    id: 'corporal',
    label: 'Corporal',
    shortLabel: 'Corporal',
    theme: 'marrom',
    isServiceCategory: true,
    items: [
      {
        id: 'depilacao-feminina',
        title: 'Depilação com Cera — Feminina',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Depilação com Cera Feminina.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'depilacao-masculina',
        title: 'Depilação com Cera — Masculina',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Depilação com Cera Masculina.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'massagem-relaxante',
        title: 'Massagem Relaxante',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Massagem Relaxante.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'massagem-terapeutica',
        title: 'Massagem Terapêutica',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Massagem Terapêutica.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'massagem-com-ventosa',
        title: 'Massagem com Ventosa',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Massagem com Ventosa.'
        ),
        actionLabel: 'Agendar',
      },
    ],
  },
  {
    id: 'unhas',
    label: 'Unhas',
    shortLabel: 'Unhas',
    theme: 'amarelo',
    isServiceCategory: true,
    items: [
      {
        id: 'manicure-pedicure',
        title: 'Manicure e Pedicure',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Manicure e Pedicure.'
        ),
        actionLabel: 'Agendar',
      },
    ],
  },
  {
    id: 'localizacao-avaliacoes',
    label: 'Endereço e Avaliações',
    shortLabel: 'Informações',
    theme: 'neutro',
    items: [
      {
        id: 'localizacao',
        title: 'Como chegar (Paraíso - TO)',
        href: 'https://maps.app.goo.gl/vxxYYb5g8yHu9snE8?g_st=ic',
        actionLabel: 'Abrir mapa',
      },
      {
        id: 'avaliacoes',
        title: 'Avalie-nos no Google',
        href: 'https://g.page/r/Ce5_EAaS15IuEBM/review',
        actionLabel: 'Avaliar',
      },
    ],
  },
];

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com/rarasclinic' },
] as const;
