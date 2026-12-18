import React, { useState } from "react";
import { FeatherCheck } from "@subframe/core";
import { FeatherPlus } from "@subframe/core";

type SetupService = { name: string; min: string; price: string; on: boolean };

const initialServices: SetupService[] = [
  { name: "Corte feminino", min: "45", price: "90,00", on: true },
  { name: "Corte masculino", min: "30", price: "50,00", on: true },
  { name: "Escova", min: "40", price: "60,00", on: true },
  { name: "Coloração", min: "120", price: "180,00", on: true },
  { name: "Mechas", min: "", price: "", on: false },
  { name: "Hidratação", min: "", price: "", on: false },
  { name: "Progressiva", min: "", price: "", on: false },
  { name: "Penteado", min: "", price: "", on: false },
];

function ConfiguracaoInicial({
  onFinish,
  onBack,
}: {
  onFinish: () => void;
  onBack: () => void;
}) {
  const [services, setServices] = useState(initialServices);
  const update = (i: number, patch: Partial<SetupService>) =>
    setServices(services.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  const count = services.filter((s) => s.on).length;

  return (
    <div className="flex min-h-full w-full flex-col items-center bg-[#f4f5f7]">
      <header className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] bg-white px-8 py-4 mobile:px-4">
        <span className="font-['Inter'] text-[18px] font-[600] leading-[24px] tracking-[-0.01em] text-[#15171a]">
          Agendê
        </span>
        <span onClick={onFinish} className="cursor-pointer font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#6b7078] hover:text-[#15171a]">
          Pular por enquanto
        </span>
      </header>
      <div className="flex w-full flex-col items-center gap-6 px-6 py-10 mobile:px-4 mobile:py-6">
        <div className="flex w-full max-w-[720px] items-center gap-3">
          <div className="flex items-center gap-2 flex-none mobile:hidden">
            <div className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#15171a]">
              <FeatherCheck className="font-['Figtree'] text-[12px] font-[400] leading-[16px] text-white" />
            </div>
            <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
              Seu salão
            </span>
          </div>
          <div className="flex h-px grow shrink-0 basis-0 items-start bg-[#e3e5e9] mobile:hidden" />
          <div className="flex items-center gap-2 flex-none mobile:hidden">
            <div className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#15171a]">
              <FeatherCheck className="font-['Figtree'] text-[12px] font-[400] leading-[16px] text-white" />
            </div>
            <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
              Horário de funcionamento
            </span>
          </div>
          <div className="flex h-px grow shrink-0 basis-0 items-start bg-[#e3e5e9] mobile:hidden" />
          <div className="flex items-center gap-2 flex-none">
            <div className="flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 border-solid border-[#15171a] bg-white">
              <span className="font-['Inter'] text-[11px] font-[600] leading-[14px] text-[#15171a] tabular-nums">
                3
              </span>
            </div>
            <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
              Serviços
            </span>
            <span className="hidden font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] mobile:inline">
              · Passo 3 de 4
            </span>
          </div>
          <div className="flex h-px grow shrink-0 basis-0 items-start bg-[#e3e5e9] mobile:hidden" />
          <div className="flex items-center gap-2 flex-none mobile:hidden">
            <div className="flex h-5 w-5 flex-none items-center justify-center rounded-full border border-solid border-[#c4c8ce] bg-white">
              <span className="font-['Inter'] text-[11px] font-[600] leading-[14px] text-[#6b7078] tabular-nums">
                4
              </span>
            </div>
            <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#6b7078]">
              Equipe
            </span>
          </div>
        </div>
        <div className="flex w-full max-w-[720px] flex-col items-start rounded-[8px] border border-solid border-[#e3e5e9] bg-white">
          <div className="flex w-full flex-col items-start gap-1 px-8 pt-8 pb-5 mobile:px-5 mobile:pt-6">
            <h1 className="font-['Inter'] text-[22px] font-[600] leading-[28px] tracking-[-0.01em] text-[#15171a]">
              Quais serviços o salão oferece?
            </h1>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
              Escolha os mais comuns e ajuste preço e duração. Dá para mudar
              depois.
            </span>
          </div>
          <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-8 pb-2 mobile:hidden">
            <span className="grow shrink-0 basis-0 font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078] pl-8">
              Serviço
            </span>
            <span className="w-[120px] flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
              Duração
            </span>
            <span className="w-[140px] flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
              Preço
            </span>
          </div>
          <div className="flex w-full flex-col items-start px-8 mobile:px-5">
            {services.map((sv, i) => (
              <div
                key={i}
                className="flex w-full flex-wrap items-center gap-4 border-b border-solid border-[#e3e5e9] py-3 mobile:gap-2"
              >
                <div className="flex grow shrink-0 basis-0 items-center gap-3 mobile:basis-full">
                  <div
                    onClick={() => update(i, { on: !sv.on })}
                    className={`flex h-5 w-5 flex-none cursor-pointer items-center justify-center rounded-[4px] ${
                      sv.on ? "bg-[#15171a]" : "border border-solid border-[#c4c8ce] bg-white"
                    }`}
                  >
                    {sv.on && (
                      <FeatherCheck className="font-['Figtree'] text-[12px] font-[400] leading-[16px] text-white" />
                    )}
                  </div>
                  <input
                    value={sv.name}
                    onChange={(e) => update(i, { name: e.target.value })}
                    placeholder="Nome do serviço"
                    className="min-w-0 grow bg-transparent font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] outline-none placeholder:text-[#9aa0a8]"
                  />
                </div>
                <div className="flex h-9 w-[120px] flex-none items-center justify-between gap-2 rounded-[6px] border border-solid border-[#e3e5e9] px-3 focus-within:border-[#15171a] mobile:ml-8">
                  <input
                    value={sv.min}
                    onChange={(e) => update(i, { min: e.target.value.replace(/\D/g, ""), on: true })}
                    inputMode="numeric"
                    placeholder="0"
                    className="w-full min-w-0 bg-transparent font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a] outline-none tabular-nums placeholder:text-[#9aa0a8]"
                  />
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    min
                  </span>
                </div>
                <div className="flex h-9 w-[140px] flex-none items-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] px-3 focus-within:border-[#15171a]">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    R$
                  </span>
                  <input
                    value={sv.price}
                    onChange={(e) => update(i, { price: e.target.value.replace(/[^\d,]/g, ""), on: true })}
                    inputMode="decimal"
                    placeholder="0,00"
                    className="w-full min-w-0 bg-transparent font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a] outline-none tabular-nums placeholder:text-[#9aa0a8]"
                  />
                </div>
              </div>
            ))}
            <div
              onClick={() => setServices([...services, { name: "", min: "", price: "", on: true }])}
              className="flex w-full cursor-pointer items-center gap-2 py-4 hover:bg-[#F4F5F7]"
            >
              <FeatherPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#15171a]" />
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Adicionar outro serviço
              </span>
            </div>
          </div>
          <div className="flex w-full items-center justify-between border-t border-solid border-[#e3e5e9] px-8 py-4 mobile:px-5">
            <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
              {count} {count === 1 ? "serviço selecionado" : "serviços selecionados"}
            </span>
            <div className="flex items-center gap-2">
              <div onClick={onBack} className="flex h-8 cursor-pointer items-center rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 hover:bg-[#F4F5F7]">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                  Voltar
                </span>
              </div>
              <div onClick={onFinish} className="flex h-8 cursor-pointer items-center rounded-[6px] bg-[#15171a] px-4">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-white">
                  Continuar
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfiguracaoInicial;
