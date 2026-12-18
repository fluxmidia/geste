import { Sidebar } from "../Sidebar";
import { FeatherCalendar } from "@subframe/core";
import { FeatherPlus } from "@subframe/core";
import { FeatherScissors } from "@subframe/core";
import { FeatherUserCheck } from "@subframe/core";
import { FeatherUsers } from "@subframe/core";
import { FeatherWallet } from "@subframe/core";

function Profissionais() {
  return (
    <div className="flex h-full w-full bg-[#f4f5f7] items-stretch">
      <Sidebar active="profissionais" />
      <main className="flex flex-col items-start min-w-[0px] grow shrink basis-0 self-stretch w-full">
        <header className="flex w-full flex-wrap items-center justify-between border-b border-solid border-[#e3e5e9] bg-white px-6 py-4 gap-4 mobile:px-4">
          <div className="flex gap-3 items-baseline">
            <h1 className="font-['Inter'] text-[22px] font-[600] leading-[28px] tracking-[-0.01em] text-[#15171a]">
              Profissionais
            </h1>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
              4 na equipe
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex h-8 items-center gap-0.5 rounded-[6px] bg-[#f4f5f7] px-0.5 py-0.5">
              <div className="flex h-7 items-center rounded-[5px] bg-white px-3 shadow-sm">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                  Este mês
                </span>
              </div>
              <div className="flex h-7 items-center rounded-[5px] px-3">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#6b7078]">
                  Mês passado
                </span>
              </div>
            </div>
            <div className="flex h-8 items-center gap-2 rounded-[6px] bg-[#15171a] px-3">
              <FeatherPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-white" />
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-white">
                Adicionar profissional
              </span>
            </div>
          </div>
        </header>
        <div className="flex w-full flex-col items-start gap-5 px-6 py-5 mobile:px-4">
          <div className="w-full gap-4 grid grid-cols-4 items-stretch mobile:grid-cols-1 mobile:items-stretch">
            <div className="flex flex-col items-start gap-4 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-5 py-5">
              <div className="flex w-full items-center gap-3">
                <img
                  className="h-12 w-12 flex-none rounded-full object-cover"
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop"
                />
                <div className="flex grow shrink-0 basis-0 flex-col items-start">
                  <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                    Camila Rocha
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Colorista
                  </span>
                </div>
              </div>
              <div className="flex w-full flex-col items-start border-t border-solid border-[#e3e5e9]">
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Atendimentos no mês
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    86
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Faturamento
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 18.420,00
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Comissão do mês
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 7.368,00
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Taxa de ocupação
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    88%
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Nota média
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    4,9 de 5
                  </span>
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-0.5">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Horário de trabalho
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                  Ter a Sáb · 09:00–18:00
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Folga: Segunda
                </span>
              </div>
            </div>
            <div className="flex flex-col items-start gap-4 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-5 py-5">
              <div className="flex w-full items-center gap-3">
                <img
                  className="h-12 w-12 flex-none rounded-full object-cover"
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop"
                />
                <div className="flex grow shrink-0 basis-0 flex-col items-start">
                  <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                    Juliana Prado
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Cabeleireira
                  </span>
                </div>
              </div>
              <div className="flex w-full flex-col items-start border-t border-solid border-[#e3e5e9]">
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Atendimentos no mês
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    112
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Faturamento
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 12.640,00
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Comissão do mês
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 5.056,00
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Taxa de ocupação
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    92%
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Nota média
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    4,8 de 5
                  </span>
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-0.5">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Horário de trabalho
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                  Ter a Sáb · 08:00–17:00
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Folga: Segunda
                </span>
              </div>
            </div>
            <div className="flex flex-col items-start gap-4 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-5 py-5">
              <div className="flex w-full items-center gap-3">
                <img
                  className="h-12 w-12 flex-none rounded-full object-cover"
                  src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=120&h=120&fit=crop"
                />
                <div className="flex grow shrink-0 basis-0 flex-col items-start">
                  <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                    Renata Alves
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Cabeleireira e escovista
                  </span>
                </div>
              </div>
              <div className="flex w-full flex-col items-start border-t border-solid border-[#e3e5e9]">
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Atendimentos no mês
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    98
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Faturamento
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 9.310,00
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Comissão do mês
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 3.258,50
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Taxa de ocupação
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    81%
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Nota média
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    4,7 de 5
                  </span>
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-0.5">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Horário de trabalho
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                  Seg a Sex · 10:00–19:00
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Folga: Sábado
                </span>
              </div>
            </div>
            <div className="flex flex-col items-start gap-4 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-5 py-5">
              <div className="flex w-full items-center gap-3">
                <img
                  className="h-12 w-12 flex-none rounded-full object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop"
                />
                <div className="flex grow shrink-0 basis-0 flex-col items-start">
                  <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                    Bianca Souza
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Terapeuta capilar
                  </span>
                </div>
              </div>
              <div className="flex w-full flex-col items-start border-t border-solid border-[#e3e5e9]">
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Atendimentos no mês
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    64
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Faturamento
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 7.680,00
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Comissão do mês
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 2.688,00
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Taxa de ocupação
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    74%
                  </span>
                </div>
                <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2">
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Nota média
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    4,9 de 5
                  </span>
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-0.5">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Horário de trabalho
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                  Ter a Sáb · 11:00–19:00
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Folga: Segunda
                </span>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col items-start rounded-[8px] border border-solid border-[#e3e5e9] bg-white">
            <div className="flex w-full items-center justify-between px-5 py-4">
              <div className="flex flex-col items-start gap-0.5">
                <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                  Comissões do mês
                </span>
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                  Fechamento em 30 de maio · R$ 13.314,50 a pagar de R$
                  18.370,50
                </span>
              </div>
            </div>
            <div className="flex w-full flex-col items-start overflow-x-auto">
              <div className="flex w-full min-w-[720px] items-center border-y border-solid border-[#e3e5e9] bg-[#f9fafb] px-5 py-2">
                <span className="grow shrink-0 basis-0 font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                  Profissional
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078] text-right">
                  Serviços realizados
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078] text-right">
                  Base de cálculo
                </span>
                <span className="w-16 flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078] text-right">
                  %
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078] text-right">
                  Valor a pagar
                </span>
                <span className="w-28 flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078] text-right">
                  Status
                </span>
              </div>
              <div className="flex w-full min-w-[720px] items-center border-b border-solid border-[#e3e5e9] px-5 py-3">
                <div className="flex grow shrink-0 basis-0 items-center gap-3">
                  <img
                    className="h-7 w-7 flex-none rounded-full object-cover"
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop"
                  />
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Camila Rocha
                  </span>
                </div>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  86
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  R$ 18.420,00
                </span>
                <span className="w-16 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  40%
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] text-right tabular-nums">
                  R$ 7.368,00
                </span>
                <div className="flex w-28 flex-none items-center justify-end">
                  <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#15171a] rounded-[4px] border border-solid border-[#15171a] px-2 py-0.5">
                    A pagar
                  </span>
                </div>
              </div>
              <div className="flex w-full min-w-[720px] items-center border-b border-solid border-[#e3e5e9] px-5 py-3">
                <div className="flex grow shrink-0 basis-0 items-center gap-3">
                  <img
                    className="h-7 w-7 flex-none rounded-full object-cover"
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop"
                  />
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Juliana Prado
                  </span>
                </div>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  112
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  R$ 12.640,00
                </span>
                <span className="w-16 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  40%
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] text-right tabular-nums">
                  R$ 5.056,00
                </span>
                <div className="flex w-28 flex-none items-center justify-end">
                  <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#2f8f5b] rounded-[4px] bg-[#e9f5ee] px-2 py-0.5">
                    Pago
                  </span>
                </div>
              </div>
              <div className="flex w-full min-w-[720px] items-center border-b border-solid border-[#e3e5e9] px-5 py-3">
                <div className="flex grow shrink-0 basis-0 items-center gap-3">
                  <img
                    className="h-7 w-7 flex-none rounded-full object-cover"
                    src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=80&h=80&fit=crop"
                  />
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Renata Alves
                  </span>
                </div>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  98
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  R$ 9.310,00
                </span>
                <span className="w-16 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  35%
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] text-right tabular-nums">
                  R$ 3.258,50
                </span>
                <div className="flex w-28 flex-none items-center justify-end">
                  <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#15171a] rounded-[4px] border border-solid border-[#15171a] px-2 py-0.5">
                    A pagar
                  </span>
                </div>
              </div>
              <div className="flex w-full min-w-[720px] items-center px-5 py-3">
                <div className="flex grow shrink-0 basis-0 items-center gap-3">
                  <img
                    className="h-7 w-7 flex-none rounded-full object-cover"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop"
                  />
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Bianca Souza
                  </span>
                </div>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  64
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  R$ 7.680,00
                </span>
                <span className="w-16 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  35%
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] text-right tabular-nums">
                  R$ 2.688,00
                </span>
                <div className="flex w-28 flex-none items-center justify-end">
                  <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#15171a] rounded-[4px] border border-solid border-[#15171a] px-2 py-0.5">
                    A pagar
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Profissionais;
