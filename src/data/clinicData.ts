export type CategoryTheme = 'verde' | 'rosa' | 'marrom' | 'amarelo' | 'neutro';

export interface DirectSubLinkItem {
  id: string;
  title: string;
  href: string;
  actionLabel: string;
}

export interface DirectLinkItem {
  id: string;
  title: string;
  hint?: string;
  href?: string;
  actionLabel: string;
  subItems?: DirectSubLinkItem[];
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
const WA_PALMAS_PORTO = '5563976011741';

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
        id: 'podologia-cidades',
        title: 'Podologia',
        hint: 'Paraíso · Palmas · Porto Nacional',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'podologia-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário de Podologia em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'podologia-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário com a podóloga em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'podologia-porto-nacional',
            title: 'Porto Nacional (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário com a podóloga em Porto Nacional.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'podoprofilaxia-cidades',
        title: 'Podoprofilaxia',
        hint: 'Paraíso · Palmas',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'podoprofilaxia-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário de Podoprofilaxia em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'podoprofilaxia-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário de Podoprofilaxia em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'verruga-plantar-cidades',
        title: 'Verruga Plantar (Olho de Peixe)',
        hint: 'Palmas · Porto Nacional · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'verruga-plantar-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Remoção de Verruga Plantar em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'verruga-plantar-porto-nacional',
            title: 'Porto Nacional (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Remoção de Verruga Plantar em Porto Nacional.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'verruga-plantar-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Remoção de Verruga Plantar em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
    ],
  },
  {
    id: 'facial',
    label: 'Facial',
    shortLabel: 'Facial',
    theme: 'rosa',
    isServiceCategory: true,
    items: [
      {
        id: 'limpeza-de-pele-cidades',
        title: 'Limpeza de Pele',
        hint: 'Paraíso · Palmas',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'limpeza-de-pele-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Limpeza de Pele em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'limpeza-de-pele-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Limpeza de Pele em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'dermaplaning-cidades',
        title: 'Dermaplaning',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'dermaplaning-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Dermaplaning em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'dermaplaning-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Dermaplaning em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'design-sobrancelhas-cidades',
        title: 'Design de Sobrancelhas',
        hint: 'Apenas Paraíso (TO)',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'design-sobrancelhas-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Design de Sobrancelhas em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'extensao-de-cilios-cidades',
        title: 'Extensão de Cílios',
        hint: 'Apenas Paraíso (TO)',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'extensao-de-cilios-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Extensão de Cílios em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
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
        id: 'depilacao-feminina-cidades',
        title: 'Depilação com Cera — Feminina',
        hint: 'Apenas Paraíso (TO)',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'depilacao-feminina-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Depilação com Cera Feminina em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'depilacao-masculina-cidades',
        title: 'Depilação com Cera — Masculina',
        hint: 'Apenas Paraíso (TO)',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'depilacao-masculina-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Depilação com Cera Masculina em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'massagem-relaxante-cidades',
        title: 'Massagem Relaxante',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'massagem-relaxante-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Massagem Relaxante em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'massagem-relaxante-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Massagem Relaxante em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'massagem-terapeutica-cidades',
        title: 'Massagem Terapêutica',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'massagem-terapeutica-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Massagem Terapêutica em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'massagem-terapeutica-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Massagem Terapêutica em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'massagem-com-ventosa-cidades',
        title: 'Massagem com Ventosa',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'massagem-com-ventosa-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Massagem com Ventosa em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'massagem-com-ventosa-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Massagem com Ventosa em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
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
        id: 'manicure-pedicure-cidades',
        title: 'Manicure e Pedicure',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'manicure-pedicure-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Manicure e Pedicure em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'manicure-pedicure-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Manicure e Pedicure em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
    ],
  },
  {
    id: 'localizacao-avaliacoes',
    label: 'Avaliações',
    shortLabel: 'Avaliações',
    theme: 'neutro',
    items: [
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
