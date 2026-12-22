import { useEffect } from 'react';
import { X } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({
  isOpen,
  onClose,
}: PrivacyPolicyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[85vh] overflow-y-auto bg-[#141615] border border-[#2B302D] rounded-xl p-6 sm:p-7 text-[#F4F3F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#232825]">
          <div>
            <p className="text-xs text-[#A8B0AB]">Raras Clinic · LGPD</p>
            <h2
              id="privacy-modal-title"
              className="font-display text-2xl sm:text-3xl font-medium text-[#F7F5F0] mt-0.5"
            >
              Política de Privacidade e Cookies
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar política de privacidade"
            className="p-2 text-[#A8B0AB] hover:text-[#F4F3F0] rounded-lg transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#4EA684]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-xs sm:text-sm text-[#B8C0BB] leading-relaxed">
          <p>
            A <strong className="font-medium text-[#F4F3F0]">Raras Clinic</strong>{' '}
            respeita a sua privacidade e atua em conformidade com a Lei Geral de
            Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018).
          </p>

          <div>
            <h3 className="text-sm font-semibold text-[#F4F3F0] mb-1">
              1. Coleta de dados nesta página
            </h3>
            <p>
              Esta página não solicita cadastro, formulários ou dados pessoais
              sensíveis. Ao tocar em um botão de agendamento, você é direcionado
              voluntariamente ao WhatsApp oficial da unidade escolhida para
              combinar seu horário.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F4F3F0] mb-1">
              2. Uso de cookies e Meta Pixel
            </h3>
            <p>
              Utilizamos cookies e o Meta Pixel exclusivamente para mensurar
              acessos à página e cliques de contato de forma agregada e anônima,
              sem envio de informações médicas ou dados pessoais sensíveis. Você
              pode desativar cookies a qualquer momento nas configurações do seu
              navegador.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F4F3F0] mb-1">
              3. Contato e direitos do titular
            </h3>
            <p>
              Para dúvidas sobre privacidade ou solicitações relacionadas aos
              seus dados, entre em contato pelos canais oficiais da Raras Clinic
              em Paraíso do Tocantins (TO) pelo WhatsApp (63) 99911-8424.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#232825] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-5 py-2 bg-[#1F5944] hover:bg-[#276E54] text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
