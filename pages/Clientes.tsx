import { Sidebar } from "../Sidebar";
import { FeatherCalendar } from "@subframe/core";
import { FeatherCalendarPlus } from "@subframe/core";
import { FeatherChevronDown } from "@subframe/core";
import { FeatherChevronLeft } from "@subframe/core";
import { FeatherChevronRight } from "@subframe/core";
import { FeatherMessageCircle } from "@subframe/core";
import { FeatherPlus } from "@subframe/core";
import { FeatherScissors } from "@subframe/core";
import { FeatherSearch } from "@subframe/core";
import { FeatherUserCheck } from "@subframe/core";
import { FeatherUsers } from "@subframe/core";
import { FeatherWallet } from "@subframe/core";
import { FeatherX } from "@subframe/core";

function Clientes() {
  return (
    <div className="flex h-full w-full bg-[#f4f5f7] items-stretch">
      <Sidebar active="clientes" />
      <main className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start self-stretch">
        <header className="flex w-full flex-wrap items-center justify-between border-b border-solid border-[#e3e5e9] bg-white px-6 py-4 gap-4 mobile:px-4">
          <div className="flex gap-3 items-baseline">
            <h1 className="font-['Inter'] text-[22px] font-[600] leading-[28px] tracking-[-0.01em] text-[#15171a]">
              Clientes
            </h1>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078] tabular-nums">
              312 clientes
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 mobile:w-full">
            <div className="flex h-8 items-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 w-[260px] flex-none shrink mobile:w-full">
              <FeatherSearch className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#6b7078]" />
              <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                Buscar por nome ou telefone…
              </span>
            </div>
            <div className="flex h-8 items-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3">
              <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                Status:
              </span>
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Todas
              </span>
              <FeatherChevronDown className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#6b7078]" />
            </div>
            <div className="flex h-8 items-center gap-2 rounded-[6px] bg-[#15171a] px-3">
              <FeatherPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-white" />
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-white">
                Nova cliente
              </span>
            </div>
          </div>
        </header>
        <div className="flex w-full grow shrink-0 basis-0 items-stretch">
          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-4 self-stretch px-6 py-5 mobile:px-4">
            <div className="flex w-full flex-wrap rounded-[8px] border border-solid border-[#e3e5e9] bg-white items-stretch">
              <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 px-5 py-3 mobile:basis-[50%]">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Clientes ativas (90 dias)
                </span>
                <span className="font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums">
                  186
                </span>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-l border-solid border-[#e3e5e9] px-5 py-3 mobile:basis-[50%]">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Novas este mês
                </span>
                <span className="font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums">
                  14
                </span>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-l border-solid border-[#e3e5e9] px-5 py-3 mobile:basis-[50%] mobile:border-l-0 mobile:border-t">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Retorno atrasado
                </span>
                <span className="font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#b3302f] tabular-nums">
                  27
                </span>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-l border-solid border-[#e3e5e9] px-5 py-3 mobile:basis-[50%] mobile:border-t">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Aniversariantes de maio
                </span>
                <span className="font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums">
                  9
                </span>
              </div>
            </div>
            <div className="flex w-full flex-col items-start rounded-[8px] border border-solid border-[#e3e5e9] bg-white overflow-x-auto">
              <div className="flex w-full min-w-[832px] flex-col items-start">
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] bg-[#fafbfc] px-5 py-2.5">
                  <span className="min-w-[176px] grow shrink-0 basis-0 font-['Inter'] text-[11px] font-[500] leading-[16px] tracking-[0.04em] text-[#6b7078]">
                    CLIENTE
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] tracking-[0.04em] text-[#6b7078]">
                    ÚLTIMA VISITA
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] tracking-[0.04em] text-[#6b7078]">
                    PRÓXIMA
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] tracking-[0.04em] text-[#6b7078]">
                    PROFISSIONAL
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] tracking-[0.04em] text-[#6b7078] text-right">
                    VISITAS
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] tracking-[0.04em] text-[#6b7078] text-right">
                    TOTAL GASTO
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] tracking-[0.04em] text-[#6b7078]">
                    SITUAÇÃO
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] bg-[#f4f5f7] px-5 py-3">
                  <div className="flex min-w-[176px] grow shrink-0 basis-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                      <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                        ML
                      </span>
                    </div>
                    <div className="flex flex-col items-start whitespace-nowrap">
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                        Marta Lins
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        (11) 98472-3051
                      </span>
                    </div>
                  </div>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    Hoje, 10:00
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    12 jun
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    Camila Rocha
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                    14
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 3.920,00
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                    Em atendimento
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#fafbfc]">
                  <div className="flex min-w-[176px] grow shrink-0 basis-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                      <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                        AF
                      </span>
                    </div>
                    <div className="flex flex-col items-start whitespace-nowrap">
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                        Ana Ferreira
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        (11) 99130-4428
                      </span>
                    </div>
                  </div>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    Hoje, 09:00
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    —
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    Juliana Prado
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                    22
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 2.640,00
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Em dia
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#fafbfc]">
                  <div className="flex min-w-[176px] grow shrink-0 basis-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                      <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                        BC
                      </span>
                    </div>
                    <div className="flex flex-col items-start whitespace-nowrap">
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                        Beatriz Carvalho
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        (11) 97755-0192
                      </span>
                    </div>
                  </div>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    02 mai
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    28 mai
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    Renata Alves
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                    9
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 1.485,00
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Em dia
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#fafbfc]">
                  <div className="flex min-w-[176px] grow shrink-0 basis-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                      <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                        CO
                      </span>
                    </div>
                    <div className="flex flex-col items-start whitespace-nowrap">
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                        Carla Oliveira
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        (11) 98820-6713
                      </span>
                    </div>
                  </div>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    18 fev
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    —
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    Camila Rocha
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                    11
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 2.090,00
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#b3302f]">
                    Retorno atrasado
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#fafbfc]">
                  <div className="flex min-w-[176px] grow shrink-0 basis-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                      <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                        DS
                      </span>
                    </div>
                    <div className="flex flex-col items-start whitespace-nowrap">
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                        Débora Santos
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        (11) 99604-2287
                      </span>
                    </div>
                  </div>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    09 mai
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    —
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    Bianca Souza
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                    1
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 120,00
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Nova
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#fafbfc]">
                  <div className="flex min-w-[176px] grow shrink-0 basis-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                      <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                        FN
                      </span>
                    </div>
                    <div className="flex flex-col items-start whitespace-nowrap">
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                        Fernanda Nogueira
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        (11) 98213-7740
                      </span>
                    </div>
                  </div>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    26 abr
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    21 mai
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    Juliana Prado
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                    17
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 4.310,00
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Em dia
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#fafbfc]">
                  <div className="flex min-w-[176px] grow shrink-0 basis-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                      <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                        GM
                      </span>
                    </div>
                    <div className="flex flex-col items-start whitespace-nowrap">
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                        Gabriela Moura
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        (11) 97441-0985
                      </span>
                    </div>
                  </div>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    04 mar
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    —
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    Renata Alves
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                    6
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 780,00
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#b3302f]">
                    Retorno atrasado
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#fafbfc]">
                  <div className="flex min-w-[176px] grow shrink-0 basis-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                      <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                        HR
                      </span>
                    </div>
                    <div className="flex flex-col items-start whitespace-nowrap">
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                        Helena Ribeiro
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        (11) 99278-5531
                      </span>
                    </div>
                  </div>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    11 mai
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    08 jun
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    Camila Rocha
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                    31
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 6.215,00
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Em dia
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#fafbfc]">
                  <div className="flex min-w-[176px] grow shrink-0 basis-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                      <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                        IB
                      </span>
                    </div>
                    <div className="flex flex-col items-start whitespace-nowrap">
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                        Isabela Barros
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        (11) 98067-3394
                      </span>
                    </div>
                  </div>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    13 mai
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    —
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    Bianca Souza
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                    2
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 260,00
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Nova
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 px-5 py-3 hover:bg-[#fafbfc]">
                  <div className="flex min-w-[176px] grow shrink-0 basis-0 items-center gap-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                      <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                        JT
                      </span>
                    </div>
                    <div className="flex flex-col items-start whitespace-nowrap">
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                        Juliana Teixeira
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        (11) 97392-8126
                      </span>
                    </div>
                  </div>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                    22 jan
                  </span>
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    —
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    Juliana Prado
                  </span>
                  <span className="w-12 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                    8
                  </span>
                  <span className="w-24 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 1.160,00
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#b3302f]">
                    Retorno atrasado
                  </span>
                </div>
              </div>
            </div>
            <div className="flex w-full items-center justify-between px-1">
              <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                Mostrando 1–10 de 312
              </span>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[6px] border border-solid border-[#e3e5e9] bg-white">
                  <FeatherChevronLeft className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#15171a]" />
                </div>
                <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[6px] border border-solid border-[#e3e5e9] bg-white">
                  <FeatherChevronRight className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#15171a]" />
                </div>
              </div>
            </div>
          </div>
          <aside className="flex w-80 flex-none flex-col items-start gap-5 self-stretch border-l border-solid border-[#e3e5e9] bg-white px-5 py-5 mobile:hidden">
            <div className="flex w-full items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#eceef1]">
                  <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                    ML
                  </span>
                </div>
                <div className="flex flex-col items-start">
                  <span className="font-['Inter'] text-[18px] font-[600] leading-[24px] text-[#15171a]">
                    Marta Lins
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    (11) 98472-3051
                  </span>
                </div>
              </div>
              <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[6px] hover:bg-[#F4F5F7]">
                <FeatherX className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#6b7078]" />
              </div>
            </div>
            <div className="flex w-full flex-col items-start border-t border-solid border-[#e3e5e9]">
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2.5">
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                  Aniversário
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                  23 de setembro
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2.5">
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                  Cliente desde
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                  Março de 2022
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2.5">
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                  Ticket médio
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                  R$ 280,00
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2.5">
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                  Próxima visita
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                  12 jun, 14:00
                </span>
              </div>
            </div>
            <div className="flex w-full flex-col items-start gap-1.5">
              <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                Observações
              </span>
              <span className="font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#15171a]">
                Fórmula de cor: 6.1 + 20 vol, 35 min de pausa.
              </span>
              <span className="font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#15171a]">
                Alergia a amônia. Sensibilidade no couro cabeludo, usar
                protetor.
              </span>
              <span className="font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#15171a]">
                Prefere horários pela manhã.
              </span>
            </div>
            <div className="flex w-full flex-col items-start gap-2">
              <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                Últimas visitas
              </span>
              <div className="flex w-full flex-col items-start border-t border-solid border-[#e3e5e9]">
                <div className="flex w-full items-start justify-between border-b border-solid border-[#e3e5e9] py-2.5 gap-3">
                  <div className="flex flex-col items-start">
                    <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                      Coloração raiz + escova
                    </span>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                      12 mar · Camila Rocha
                    </span>
                  </div>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 320,00
                  </span>
                </div>
                <div className="flex w-full items-start justify-between border-b border-solid border-[#e3e5e9] py-2.5 gap-3">
                  <div className="flex flex-col items-start">
                    <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                      Corte + hidratação
                    </span>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                      06 fev · Camila Rocha
                    </span>
                  </div>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 230,00
                  </span>
                </div>
                <div className="flex w-full items-start justify-between border-b border-solid border-[#e3e5e9] py-2.5 gap-3">
                  <div className="flex flex-col items-start">
                    <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                      Coloração raiz
                    </span>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                      09 jan · Camila Rocha
                    </span>
                  </div>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 280,00
                  </span>
                </div>
                <div className="flex w-full items-start justify-between border-b border-solid border-[#e3e5e9] py-2.5 gap-3">
                  <div className="flex flex-col items-start">
                    <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                      Escova
                    </span>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                      20 dez · Juliana Prado
                    </span>
                  </div>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 90,00
                  </span>
                </div>
              </div>
            </div>
            <div className="flex w-full grow shrink-0 basis-0 items-end gap-2">
              <div className="flex h-8 grow shrink-0 basis-0 items-center justify-center gap-2 rounded-[6px] border border-solid border-[#15171a] bg-white">
                <FeatherCalendarPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#15171a]" />
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                  Agendar
                </span>
              </div>
              <div className="flex h-8 grow shrink-0 basis-0 items-center justify-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] bg-white">
                <FeatherMessageCircle className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#15171a]" />
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                  WhatsApp
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Clientes;
