import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export interface PromoLeadRecord {
  id: string;
  name: string;
  whatsapp: string;
  createdAt: Timestamp | null;
}

const WHATSAPP_PATTERN = /^[0-9()+\-\s]+$/;

export function extractDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function formatBrazilWhatsApp(raw: string): string {
  const digits = extractDigits(raw).slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function buildLeadWhatsAppUrl(whatsapp: string, name: string): string {
  const digits = extractDigits(whatsapp);
  const fullNumber = digits.startsWith('55') ? digits : `55${digits}`;
  const firstName = name.trim().split(/\s+/)[0] || '';
  const greeting = firstName
    ? `Olá, ${firstName}! Tudo bem? Aqui é da Raras Clinic. Passando para compartilhar uma condição exclusiva para você!`
    : 'Olá, tudo bem? Aqui é da Raras Clinic. Passando para compartilhar uma condição exclusiva para você!';
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(greeting)}`;
}

export async function submitPromoLead(input: {
  name: string;
  whatsapp: string;
}): Promise<void> {
  const cleanName = input.name.trim().replace(/\s+/g, ' ').slice(0, 80);
  const digits = extractDigits(input.whatsapp);
  const formattedWhatsApp = formatBrazilWhatsApp(digits).slice(0, 20);

  if (cleanName.length < 2) {
    throw new Error('Por favor, informe seu nome completo.');
  }

  if (
    digits.length < 10 ||
    digits.length > 11 ||
    formattedWhatsApp.length < 10 ||
    formattedWhatsApp.length > 20 ||
    !WHATSAPP_PATTERN.test(formattedWhatsApp)
  ) {
    throw new Error('Por favor, informe um WhatsApp válido com DDD.');
  }

  try {
    await addDoc(collection(db, 'promo_leads'), {
      name: cleanName,
      whatsapp: formattedWhatsApp,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'promo_leads');
  }
}

export async function deletePromoLead(leadId: string): Promise<void> {
  if (!/^[a-zA-Z0-9_-]{2,80}$/.test(leadId)) {
    return;
  }

  const path = `promo_leads/${leadId}`;
  try {
    await deleteDoc(doc(db, 'promo_leads', leadId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
