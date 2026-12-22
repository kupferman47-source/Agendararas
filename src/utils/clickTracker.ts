import {
  doc,
  increment,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  type CategoryTheme,
  DIRECT_LINK_GROUPS,
  SOCIAL_LINKS,
} from '../data/clinicData';
import { db, handleFirestoreError, OperationType } from '../firebase';

export interface TrackedButtonMeta {
  id: string;
  label: string;
  serviceTitle: string;
  city?: string;
  categoryId: string;
  categoryLabel: string;
  theme: CategoryTheme;
}

const BUTTON_ID_PATTERN = /^[a-zA-Z0-9_-]{2,80}$/;

function buildTrackedButtonsCatalog(): TrackedButtonMeta[] {
  const items: TrackedButtonMeta[] = [];

  for (const group of DIRECT_LINK_GROUPS) {
    for (const item of group.items) {
      if (item.subItems && item.subItems.length > 0) {
        for (const sub of item.subItems) {
          if (sub.cityLinks && sub.cityLinks.length > 0) {
            for (const cityLink of sub.cityLinks) {
              items.push({
                id: cityLink.id,
                label: `${sub.title} · ${cityLink.city}`,
                serviceTitle: sub.title,
                city: cityLink.city,
                categoryId: group.id,
                categoryLabel: group.shortLabel,
                theme: group.theme,
              });
            }
          } else {
            items.push({
              id: sub.id,
              label: `${item.title} · ${sub.title}`,
              serviceTitle: item.title,
              city: sub.title,
              categoryId: group.id,
              categoryLabel: group.shortLabel,
              theme: group.theme,
            });
          }
        }
      } else {
        items.push({
          id: item.id,
          label: item.hint ? `${item.title} (${item.hint})` : item.title,
          serviceTitle: item.title,
          city: item.hint?.includes('Paraíso') ? 'Paraíso (TO)' : undefined,
          categoryId: group.id,
          categoryLabel: group.shortLabel,
          theme: group.theme,
        });
      }
    }
  }

  for (const social of SOCIAL_LINKS) {
    items.push({
      id: `social-${social.label.toLowerCase()}`,
      label: social.label,
      serviceTitle: social.label,
      categoryId: 'localizacao-avaliacoes',
      categoryLabel: 'Redes',
      theme: 'neutro',
    });
  }

  items.push({
    id: 'promo-cadastro-abrir',
    label: 'Cadastre-se para ofertas exclusivas',
    serviceTitle: 'Ofertas e Promoções Exclusivas',
    categoryId: 'localizacao-avaliacoes',
    categoryLabel: 'Ofertas VIP',
    theme: 'amarelo',
  });

  return items;
}

export const TRACKED_BUTTONS: TrackedButtonMeta[] =
  buildTrackedButtonsCatalog();

const TRACKED_BUTTON_ID_SET = new Set(TRACKED_BUTTONS.map((btn) => btn.id));

/**
 * Records a +1 click on Firestore for any tracked button.
 * Uses atomic setDoc(..., { merge: true }) with increment(1) so both the very
 * first click (create) and subsequent clicks (update) succeed in a single write
 * without requiring read access on button_stats.
 */
export async function recordButtonClick(buttonId: string): Promise<void> {
  if (!BUTTON_ID_PATTERN.test(buttonId) || !TRACKED_BUTTON_ID_SET.has(buttonId)) {
    return;
  }

  const path = `button_stats/${buttonId}`;
  const ref = doc(db, 'button_stats', buttonId);

  try {
    await setDoc(
      ref,
      {
        buttonId,
        count: increment(1),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.WRITE, path);
    } catch {
      return;
    }
  }
}

export async function resetButtonCount(buttonId: string): Promise<void> {
  if (!BUTTON_ID_PATTERN.test(buttonId) || !TRACKED_BUTTON_ID_SET.has(buttonId)) {
    return;
  }

  const path = `button_stats/${buttonId}`;
  const ref = doc(db, 'button_stats', buttonId);

  try {
    await updateDoc(ref, {
      count: 0,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function resetAllButtonCounts(
  existingButtonIds: string[]
): Promise<void> {
  const validIds = existingButtonIds.filter(
    (id) => BUTTON_ID_PATTERN.test(id) && TRACKED_BUTTON_ID_SET.has(id)
  );
  await Promise.all(validIds.map((id) => resetButtonCount(id)));
}
