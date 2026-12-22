import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import { trackSafeLeadSignup } from '../utils/metaPixel';
import {
  extractDigits,
  formatBrazilWhatsApp,
  submitPromoLead,
} from '../utils/promoLeads';

interface PromoSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function PromoSignupModal({
  isOpen,
  onClose,
  onSuccess,
}: PromoSignupModalProps) {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = name.trim();
    const digits = extractDigits(whatsapp);

    if (trimmedName.length < 2) {
      setErrorMessage('Por favor, digite seu nome.');
      return;
    }

    if (digits.length < 10 || digits.length > 11) {
      setErrorMessage('Digite seu WhatsApp com DDD (ex.: 63 99999-9999).');
      return;
    }

    setSubmitting(true);
    try {
      await submitPromoLead({ name: trimmedName, whatsapp });
      trackSafeLeadSignup();
      setSubmitted(true);
      onSuccess?.();
    } catch (error) {
      if (
        error instanceof Error &&
        !error.message.startsWith('{') &&
        error.message.length < 120
      ) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage(
          'Não foi possível concluir seu cadastro agora. Tente novamente.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  function handleResetAndClose() {
    setSubmitted(false);
    setName('');
    setWhatsapp('');
    setErrorMessage(null);
    onClose();
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-signup-title"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-md bg-[#121514] border border-[#5B4C26] rounded-2xl shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)] ring-1 ring-inset ring-white/[0.06] overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Accent Strip */}
        <div className="px-5 pt-5 pb-4 border-b border-[#252A27] flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#2B2412] border border-[#6E5C27] flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles
                className="w-4 h-4 text-[#F0D173]"
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <h2
                id="promo-signup-title"
                className="font-display text-2xl leading-tight font-semibold text-[#F8F5EE]"
              >
                Ofertas Exclusivas
              </h2>
              <p className="text-xs text-[#C6BEB0] mt-1 leading-relaxed">
                Cadastre-se para receber ofertas de promoções e procedimentos
                exclusivos da Raras Clinic.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Fechar janela de cadastro"
            className="w-8 h-8 rounded-lg border border-[#2C332F] text-[#A8B0AB] hover:text-white hover:border-[#4F5B54] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5">
          {submitted ? (
            <div className="py-3 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#173629] border border-[#3B8266] flex items-center justify-center">
                <CheckCircle2
                  className="w-6 h-6 text-[#8ED6B8]"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-[#F7F6F3]">
                  Cadastro realizado com sucesso!
                </h3>
                <p className="text-xs text-[#B5BDB8] leading-relaxed">
                  Obrigado! Em breve enviaremos nossas ofertas de promoções e
                  procedimentos exclusivos diretamente no seu WhatsApp.
                </p>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#21614A] hover:bg-[#29755A] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Continuar para agendamentos
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="promo-lead-name"
                  className="block text-xs font-semibold text-[#E5E3DD]"
                >
                  Seu nome
                </label>
                <input
                  id="promo-lead-name"
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Digite seu nome"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0B0D0C] border border-[#2F3733] focus:border-[#D9B85B] focus:outline-none text-sm text-[#F7F6F3] placeholder:text-[#78827C] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="promo-lead-whatsapp"
                  className="block text-xs font-semibold text-[#E5E3DD]"
                >
                  Seu WhatsApp (com DDD)
                </label>
                <input
                  id="promo-lead-whatsapp"
                  type="tel"
                  inputMode="numeric"
                  required
                  maxLength={20}
                  autoComplete="tel"
                  placeholder="(63) 99999-9999"
                  value={whatsapp}
                  onChange={(event) =>
                    setWhatsapp(formatBrazilWhatsApp(event.target.value))
                  }
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#0B0D0C] border border-[#2F3733] focus:border-[#D9B85B] focus:outline-none text-sm text-[#F7F6F3] placeholder:text-[#78827C] transition-colors tabular-nums"
                />
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#6E3434] bg-[#281414] px-3.5 py-2.5 text-xs text-[#F4B8B8]"
                >
                  {errorMessage}
                </p>
              )}

              <div className="pt-1 space-y-2.5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#8A6C17] hover:bg-[#A17F1D] border border-[#E5C45C]/60 disabled:opacity-60 text-white text-sm font-semibold shadow-[0_8px_22px_-6px_rgba(0,0,0,0.75)] transition-colors cursor-pointer"
                >
                  {submitting ? 'Cadastrando...' : 'Quero receber ofertas'}
                </button>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full py-2 text-xs font-medium text-[#98A29C] hover:text-[#E6E8E6] transition-colors cursor-pointer"
                >
                  Agora não, quero apenas agendar
                </button>
              </div>

              <p className="text-[11px] text-center text-[#7E8882] leading-snug">
                Seus dados são usados apenas pela Raras Clinic para enviar
                ofertas e novidades.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
