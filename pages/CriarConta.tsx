import React, { useState } from "react";
import { FeatherCheck } from "@subframe/core";

function CriarConta({
  onCreate,
  onLogin,
}: {
  onCreate: () => void;
  onLogin: () => void;
}) {
  const [accepted, setAccepted] = useState(false);
  return (
    <div className="flex min-h-full w-full gap-2 bg-white items-stretch">
      <div className="flex grow shrink-0 basis-0 flex-col items-center justify-center self-stretch bg-white px-12 py-12 mobile:px-5 mobile:py-8">
        <div className="flex w-full max-w-[400px] flex-col items-start gap-6">
          <span className="font-['Inter'] text-[20px] font-[700] leading-[28px] tracking-[-0.02em] text-[#15171a]">
            Agendê
          </span>
          <div className="flex flex-col items-start gap-1">
            <h1 className="font-['Inter'] text-[26px] font-[600] leading-[32px] tracking-[-0.01em] text-[#15171a]">
              Crie a conta do seu salão
            </h1>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
              14 dias grátis. Sem cartão de crédito.
            </span>
          </div>
          <div onClick={onCreate} className="flex h-10 w-full flex-none cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] bg-white hover:bg-[#F4F5F7] shrink">
            <svg
              className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-default-font"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
            >
              <path
                d="M21.6 12.23c0-.71-.06-1.4-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.75 2.98-4.32 2.98-7.35"
                fill="rgb(66 133 244)"
              />
              <path
                d="M12 22c2.7 0 4.96-.9 6.62-2.42l-3.24-2.5c-.9.6-2.04.95-3.38.95-2.6 0-4.8-1.75-5.59-4.11H3.07v2.59A10 10 0 0 0 12 22"
                fill="rgb(52 168 83)"
              />
              <path
                d="M6.41 13.92a6 6 0 0 1 0-3.84V7.49H3.07a10 10 0 0 0 0 9.02z"
                fill="rgb(251 188 5)"
              />
              <path
                d="M12 5.97c1.47 0 2.79.5 3.83 1.5L18.7 4.6A10 10 0 0 0 3.07 7.49l3.34 2.59C7.2 7.72 9.4 5.97 12 5.97"
                fill="rgb(234 67 53)"
              />
            </svg>
            <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
              Continuar com Google
            </span>
          </div>
          <div className="flex w-full items-center gap-3">
            <div className="flex h-px grow shrink-0 basis-0 items-start bg-[#e3e5e9]" />
            <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
              ou
            </span>
            <div className="flex h-px grow shrink-0 basis-0 items-start bg-[#e3e5e9]" />
          </div>
          <div className="flex w-full flex-col items-start gap-4">
            <div className="flex w-full flex-col items-start gap-1.5">
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Seu nome
              </span>
              <input
                className="h-10 w-full flex-none rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a] outline-none placeholder:text-[#6b7078]"
                placeholder="Como você quer ser chamada"
                type="text"
              />
            </div>
            <div className="flex w-full flex-col items-start gap-1.5">
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Nome do salão
              </span>
              <input
                className="h-10 w-full flex-none rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a] outline-none placeholder:text-[#6b7078]"
                placeholder="Ex.: Studio Lumière"
                type="text"
              />
            </div>
            <div className="flex w-full flex-col items-start gap-1.5">
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                WhatsApp
              </span>
              <input
                className="h-10 w-full flex-none rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a] outline-none placeholder:text-[#6b7078]"
                placeholder="(00) 00000-0000"
                type="tel"
              />
            </div>
            <div className="flex w-full flex-col items-start gap-1.5">
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                E-mail
              </span>
              <input
                className="h-10 w-full flex-none rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a] outline-none placeholder:text-[#6b7078]"
                placeholder="voce@seusalao.com.br"
                type="email"
              />
            </div>
            <div className="flex w-full flex-col items-start gap-1.5">
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Senha
              </span>
              <input
                className="h-10 w-full flex-none rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a] outline-none placeholder:text-[#6b7078]"
                placeholder=""
                type="password"
              />
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                Mínimo 8 caracteres
              </span>
            </div>
          </div>
          <div className="flex w-full cursor-pointer items-start gap-2.5" onClick={() => setAccepted(!accepted)}>
            <div
              className={`flex h-4 w-4 flex-none items-center justify-center rounded-[4px] mt-0.5 ${
                accepted ? "bg-[#15171a]" : "border border-solid border-[#b8bcc2] bg-white"
              }`}
            >
              {accepted && (
                <FeatherCheck className="font-['Figtree'] text-[12px] font-[400] leading-[16px] text-white" />
              )}
            </div>
            <span className="font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#15171a]">
              Li e aceito os Termos de uso e a Política de privacidade
            </span>
          </div>
          <div className="flex w-full flex-col items-center gap-4">
            <div
              onClick={accepted ? onCreate : undefined}
              className={`flex h-10 w-full flex-none items-center justify-center rounded-[6px] bg-[#15171a] ${
                accepted ? "cursor-pointer" : "cursor-not-allowed opacity-40"
              }`}
            >
              <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-white">
                Criar conta
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                Já tem conta?
              </span>
              <span onClick={onLogin} className="cursor-pointer font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] underline">
                Entrar
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex grow shrink-0 basis-0 flex-col items-center justify-center gap-10 self-stretch bg-[#f4f5f7] px-12 py-12 mobile:hidden">
        <div className="flex w-full max-w-[420px] flex-col items-start gap-4">
          <span className="font-['Inter'] text-[18px] font-[600] leading-[24px] text-[#15171a]">
            Tudo o que o salão precisa no dia a dia
          </span>
          <div className="flex items-start gap-3">
            <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#15171a]" />
            <span className="font-['Inter'] text-[15px] font-[400] leading-[24px] text-[#15171a]">
              Agenda de toda a equipe num lugar só
            </span>
          </div>
          <div className="flex items-start gap-3">
            <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#15171a]" />
            <span className="font-['Inter'] text-[15px] font-[400] leading-[24px] text-[#15171a]">
              Lembrete automático no WhatsApp para reduzir faltas
            </span>
          </div>
          <div className="flex items-start gap-3">
            <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#15171a]" />
            <span className="font-['Inter'] text-[15px] font-[400] leading-[24px] text-[#15171a]">
              Comissões e caixa calculados sozinhos
            </span>
          </div>
        </div>
        <div className="flex w-full max-w-[420px] flex-col items-start rounded-[8px] border border-solid border-[#e3e5e9] bg-white shadow-sm">
          <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] px-4 py-3">
            <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
              Agenda de hoje
            </span>
            <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
              Sua equipe
            </span>
          </div>
          <div className="flex w-full flex-col items-start gap-2 px-4 py-4">
            <div className="flex w-full items-center gap-3">
              <span className="w-10 flex-none font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                09:00
              </span>
              <div className="flex h-11 grow shrink-0 basis-0 flex-col items-start justify-center rounded-[6px] bg-white px-3 border border-solid border-[#e3e5e9] border-l-[3px] border-l-[#15171a]">
                <div className="flex h-2 w-28 flex-none items-start rounded-full bg-[#e3e5e9] shrink" />
              </div>
            </div>
            <div className="flex w-full items-center gap-3">
              <span className="w-10 flex-none font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                10:30
              </span>
              <div className="flex h-11 grow shrink-0 basis-0 flex-col items-start justify-center rounded-[6px] bg-white px-3 border border-solid border-[#e3e5e9] border-l-[3px] border-l-[#9aa0a8]">
                <div className="flex h-2 w-20 flex-none items-start rounded-full bg-[#e3e5e9] shrink" />
              </div>
            </div>
            <div className="flex w-full items-center gap-3">
              <span className="w-10 flex-none font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                13:00
              </span>
              <div className="flex h-11 grow shrink-0 basis-0 items-center rounded-[6px] border border-dashed border-[#e3e5e9] px-3">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Livre
                </span>
              </div>
            </div>
            <div className="flex w-full items-center gap-3">
              <span className="w-10 flex-none font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                14:30
              </span>
              <div className="flex h-11 grow shrink-0 basis-0 flex-col items-start justify-center rounded-[6px] bg-white px-3 border border-solid border-[#e3e5e9] border-l-[3px] border-l-[#2f8f5b]">
                <div className="flex h-2 w-24 flex-none items-start rounded-full bg-[#e3e5e9] shrink" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CriarConta;
