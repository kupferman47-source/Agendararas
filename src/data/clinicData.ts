export type CategoryTheme =
  | 'verde'
  | 'rosa'
  | 'marrom'
  | 'amarelo'
  | 'roxo'
  | 'azul'
  | 'neutro';

export interface DirectSubLinkItem {
  id: string;
  title: string;
  href?: string;
  actionLabel?: string;
  cityLinks?: {
    id: string;
    city: string;
    href: string;
  }[];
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
  displayCount?: number;
  itemUnitSingular?: string;
  itemUnitPlural?: string;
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
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário de Podologia em Paraíso do Tocantins. Como funciona seu atendimento?'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'podologia-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário com a podóloga em Palmas. Como funciona seu atendimento?'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'podologia-porto-nacional',
            title: 'Porto Nacional (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário com a podóloga em Porto Nacional. Como funciona seu atendimento?'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'podologia-infantil-cidades',
        title: 'Podologia Infantil',
        hint: 'Paraíso · Palmas · Porto Nacional',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'podologia-infantil-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário de Podologia Infantil em Paraíso do Tocantins. Como funciona seu atendimento?'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'podologia-infantil-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário de Podologia Infantil em Palmas. Como funciona seu atendimento?'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'podologia-infantil-porto-nacional',
            title: 'Porto Nacional (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário de Podologia Infantil em Porto Nacional. Como funciona seu atendimento?'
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
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário de Podoprofilaxia em Paraíso do Tocantins. Como funciona seu atendimento?'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'podoprofilaxia-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário de Podoprofilaxia em Palmas. Como funciona seu atendimento?'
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
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Remoção de Verruga Plantar em Palmas. Como funciona seu atendimento?'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'verruga-plantar-porto-nacional',
            title: 'Porto Nacional (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Remoção de Verruga Plantar em Porto Nacional. Como funciona seu atendimento?'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'verruga-plantar-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Remoção de Verruga Plantar em Paraíso do Tocantins. Como funciona seu atendimento?'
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
        id: 'design-sobrancelhas-paraiso',
        title: 'Design de Sobrancelhas',
        hint: 'Apenas Paraíso (TO)',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Design de Sobrancelhas em Paraíso do Tocantins.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'extensao-de-cilios-paraiso',
        title: 'Extensão de Cílios',
        hint: 'Apenas Paraíso (TO)',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Extensão de Cílios em Paraíso do Tocantins.'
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
        id: 'depilacao-feminina-paraiso',
        title: 'Depilação com Cera — Feminina',
        hint: 'Apenas Paraíso (TO)',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Depilação com Cera Feminina em Paraíso do Tocantins.'
        ),
        actionLabel: 'Agendar',
      },
      {
        id: 'depilacao-masculina-paraiso',
        title: 'Depilação com Cera — Masculina',
        hint: 'Apenas Paraíso (TO)',
        href: waLink(
          WA_PARAISO,
          'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Depilação com Cera Masculina em Paraíso do Tocantins.'
        ),
        actionLabel: 'Agendar',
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
      {
        id: 'manicure-cidades',
        title: 'Manicure',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'manicure-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Manicure em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'manicure-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Manicure em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'pedicure-cidades',
        title: 'Pedicure',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'pedicure-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Pedicure em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'pedicure-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar um horário para Pedicure em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
    ],
  },
  {
    id: 'injetaveis',
    label: 'Injetáveis',
    shortLabel: 'Injetáveis',
    theme: 'roxo',
    isServiceCategory: true,
    items: [
      {
        id: 'injetaveis-pos-mounjaro-cidades',
        title: 'Reposição de Vitaminas Pós-Mounjaro',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'injetaveis-pos-mounjaro-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar Reposição de Vitaminas Pós-Mounjaro em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'injetaveis-pos-mounjaro-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar Reposição de Vitaminas Pós-Mounjaro em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'injetaveis-vitamina-d-cidades',
        title: 'Vitamina D',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'injetaveis-vitamina-d-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Vitamina D em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'injetaveis-vitamina-d-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Vitamina D em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'injetaveis-vitamina-b12-cidades',
        title: 'Vitamina B12',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'injetaveis-vitamina-b12-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Vitamina B12 em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'injetaveis-vitamina-b12-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Vitamina B12 em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'injetaveis-vitamina-c-cidades',
        title: 'Vitamina C',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'injetaveis-vitamina-c-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Vitamina C em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'injetaveis-vitamina-c-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Vitamina C em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'injetaveis-vitamina-k2-cidades',
        title: 'Vitamina K2',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'injetaveis-vitamina-k2-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Vitamina K2 em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'injetaveis-vitamina-k2-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Vitamina K2 em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'injetaveis-zinco-cidades',
        title: 'Zinco',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'injetaveis-zinco-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Zinco em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'injetaveis-zinco-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Zinco em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
      {
        id: 'injetaveis-magnesio-cidades',
        title: 'Magnésio',
        hint: 'Palmas · Paraíso',
        actionLabel: 'Escolher cidade',
        subItems: [
          {
            id: 'injetaveis-magnesio-palmas',
            title: 'Palmas (TO)',
            href: waLink(
              WA_PALMAS_PORTO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Magnésio em Palmas.'
            ),
            actionLabel: 'Agendar',
          },
          {
            id: 'injetaveis-magnesio-paraiso',
            title: 'Paraíso (TO)',
            href: waLink(
              WA_PARAISO,
              'Olá, tudo bem? Vim pelo Instagram e gostaria de agendar aplicação de Magnésio em Paraíso do Tocantins.'
            ),
            actionLabel: 'Agendar',
          },
        ],
      },
    ],
  },
  {
    id: 'cursos',
    label: 'Cursos · Raras Clinic Academy',
    shortLabel: 'Cursos',
    theme: 'azul',
    isServiceCategory: true,
    displayCount: 6,
    itemUnitSingular: 'curso',
    itemUnitPlural: 'cursos',
    items: [
      {
        id: 'cursos-profissionalizantes',
        title: 'Cursos Profissionalizantes',
        hint: 'Paraíso · Palmas — Podologia, Manicure, Depilação, Cílios, Massagem e Dermaplaning',
        actionLabel: 'Ver cursos',
        subItems: [
          {
            id: 'curso-podologia-iniciante',
            title: 'Curso de Podologia — Iniciante (do zero)',
            cityLinks: [
              {
                id: 'curso-podologia-iniciante-paraiso',
                city: 'Paraíso (TO)',
                href: waLink(
                  WA_PARAISO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Podologia Iniciante (do zero) em Paraíso do Tocantins.'
                ),
              },
              {
                id: 'curso-podologia-iniciante-palmas',
                city: 'Palmas (TO)',
                href: waLink(
                  WA_PALMAS_PORTO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Podologia Iniciante (do zero) em Palmas.'
                ),
              },
            ],
          },
          {
            id: 'curso-podologia-avancado',
            title: 'Curso de Podologia — Avançado (quem já atua)',
            cityLinks: [
              {
                id: 'curso-podologia-avancado-paraiso',
                city: 'Paraíso (TO)',
                href: waLink(
                  WA_PARAISO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Podologia Avançado (para quem já atua) em Paraíso do Tocantins.'
                ),
              },
              {
                id: 'curso-podologia-avancado-palmas',
                city: 'Palmas (TO)',
                href: waLink(
                  WA_PALMAS_PORTO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Podologia Avançado (para quem já atua) em Palmas.'
                ),
              },
            ],
          },
          {
            id: 'curso-manicure-pedicure',
            title: 'Curso de Manicure e Pedicure',
            cityLinks: [
              {
                id: 'curso-manicure-pedicure-paraiso',
                city: 'Paraíso (TO)',
                href: waLink(
                  WA_PARAISO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Manicure e Pedicure em Paraíso do Tocantins.'
                ),
              },
              {
                id: 'curso-manicure-pedicure-palmas',
                city: 'Palmas (TO)',
                href: waLink(
                  WA_PALMAS_PORTO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Manicure e Pedicure em Palmas.'
                ),
              },
            ],
          },
          {
            id: 'curso-depilacao',
            title: 'Curso de Depilação',
            cityLinks: [
              {
                id: 'curso-depilacao-paraiso',
                city: 'Paraíso (TO)',
                href: waLink(
                  WA_PARAISO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Depilação em Paraíso do Tocantins.'
                ),
              },
              {
                id: 'curso-depilacao-palmas',
                city: 'Palmas (TO)',
                href: waLink(
                  WA_PALMAS_PORTO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Depilação em Palmas.'
                ),
              },
            ],
          },
          {
            id: 'curso-extensao-cilios',
            title: 'Curso de Extensão de Cílios',
            cityLinks: [
              {
                id: 'curso-extensao-cilios-paraiso',
                city: 'Paraíso (TO)',
                href: waLink(
                  WA_PARAISO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Extensão de Cílios em Paraíso do Tocantins.'
                ),
              },
              {
                id: 'curso-extensao-cilios-palmas',
                city: 'Palmas (TO)',
                href: waLink(
                  WA_PALMAS_PORTO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Extensão de Cílios em Palmas.'
                ),
              },
            ],
          },
          {
            id: 'curso-massagem',
            title: 'Curso de Massagem',
            cityLinks: [
              {
                id: 'curso-massagem-paraiso',
                city: 'Paraíso (TO)',
                href: waLink(
                  WA_PARAISO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Massagem em Paraíso do Tocantins.'
                ),
              },
              {
                id: 'curso-massagem-palmas',
                city: 'Palmas (TO)',
                href: waLink(
                  WA_PALMAS_PORTO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Massagem em Palmas.'
                ),
              },
            ],
          },
          {
            id: 'curso-dermaplaning-facial',
            title: 'Curso de Dermaplaning Facial',
            cityLinks: [
              {
                id: 'curso-dermaplaning-facial-paraiso',
                city: 'Paraíso (TO)',
                href: waLink(
                  WA_PARAISO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Dermaplaning Facial em Paraíso do Tocantins.'
                ),
              },
              {
                id: 'curso-dermaplaning-facial-palmas',
                city: 'Palmas (TO)',
                href: waLink(
                  WA_PALMAS_PORTO,
                  'Olá, tudo bem? Vim pelo Instagram da Raras Clinic e gostaria de informações sobre o Curso de Dermaplaning Facial em Palmas.'
                ),
              },
            ],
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
