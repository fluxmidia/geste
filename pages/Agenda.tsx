import { Sidebar } from "../Sidebar";
import { FeatherCalendar } from "@subframe/core";
import { FeatherCheck } from "@subframe/core";
import { FeatherChevronDown } from "@subframe/core";
import { FeatherChevronLeft } from "@subframe/core";
import { FeatherChevronRight } from "@subframe/core";
import { FeatherPlus } from "@subframe/core";
import { FeatherScissors } from "@subframe/core";
import { FeatherSearch } from "@subframe/core";
import { FeatherUserCheck } from "@subframe/core";
import { FeatherUsers } from "@subframe/core";
import { FeatherWallet } from "@subframe/core";
import { FeatherX } from "@subframe/core";

function Agenda({ onNewAppointment }: { onNewAppointment: () => void }) {
  return (
    <div className="flex h-full w-full bg-[#f4f5f7] items-stretch">
      <Sidebar active="agenda" />
      <main className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start self-stretch">
        <header className="flex w-full flex-wrap items-center justify-between border-b border-solid border-[#e3e5e9] bg-white px-6 py-4 gap-4 mobile:px-4">
          <div className="flex gap-3 items-baseline">
            <h1 className="font-['Inter'] text-[22px] font-[600] leading-[28px] tracking-[-0.01em] text-[#15171a]">
              Agenda do dia
            </h1>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
              Terça, 14 de maio
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[6px] border border-solid border-[#e3e5e9] bg-white">
              <FeatherChevronLeft className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#15171a]" />
            </div>
            <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[6px] border border-solid border-[#e3e5e9] bg-white">
              <FeatherChevronRight className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#15171a]" />
            </div>
            <div className="flex h-8 items-center rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3">
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Hoje
              </span>
            </div>
            <div className="flex h-8 items-center gap-0.5 rounded-[6px] bg-[#f4f5f7] px-0.5 py-0.5">
              <div className="flex h-7 items-center rounded-[5px] bg-white px-3 shadow-sm">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                  Dia
                </span>
              </div>
              <div className="flex h-7 items-center rounded-[5px] px-3">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#6b7078]">
                  Semana
                </span>
              </div>
            </div>
            <div className="flex h-8 items-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3">
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Todas as profissionais
              </span>
              <FeatherChevronDown className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#6b7078]" />
            </div>
            <div className="flex h-8 w-[200px] flex-none items-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 shrink mobile:w-full mobile:shrink">
              <FeatherSearch className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#6b7078]" />
              <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                Buscar cliente…
              </span>
            </div>
            <div className="flex h-8 cursor-pointer items-center gap-2 rounded-[6px] bg-[#15171a] px-3" onClick={onNewAppointment}>
              <FeatherPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-white" />
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-white">
                Novo agendamento
              </span>
            </div>
          </div>
        </header>
        <div className="flex w-full grow shrink-0 basis-0 items-stretch mobile:flex-col">
          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-4 px-6 py-5 mobile:px-4">
            <div className="flex w-full flex-wrap rounded-[8px] border border-solid border-[#e3e5e9] bg-white items-stretch">
              <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 px-5 py-3 mobile:basis-[50%]">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Atendimentos
                </span>
                <span className="font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums">
                  21
                </span>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-l border-solid border-[#e3e5e9] px-5 py-3 mobile:basis-[50%]">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Concluídos
                </span>
                <span className="font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums">
                  7
                </span>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-l border-solid border-[#e3e5e9] px-5 py-3 mobile:basis-[50%] mobile:border-l-0 mobile:border-t">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Previsto
                </span>
                <span className="font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums">
                  R$ 3.860,00
                </span>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-l border-solid border-[#e3e5e9] px-5 py-3 mobile:basis-[50%] mobile:border-t">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Recebido
                </span>
                <span className="font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums">
                  R$ 1.180,00
                </span>
              </div>
            </div>
            <div className="flex w-full flex-col items-start rounded-[8px] border border-solid border-[#e3e5e9] bg-white overflow-x-auto">
              <div className="flex w-full min-w-[760px] flex-col items-start">
                <div className="flex w-full border-b border-solid border-[#e3e5e9] items-stretch">
                  <div className="flex w-16 flex-none items-end self-stretch px-3 py-3">
                    <span className="font-['Inter'] text-[11px] font-[500] leading-[14px] tracking-[0.04em] text-[#6b7078] uppercase">
                      Hora
                    </span>
                  </div>
                  <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch border-l border-solid border-[#e3e5e9] px-3 py-3">
                    <span className="font-['Inter'] text-[15px] font-[500] leading-[20px] text-[#15171a]">
                      Camila Rocha
                    </span>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                      6 atendimentos · R$ 1.240
                    </span>
                  </div>
                  <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch border-l border-solid border-[#e3e5e9] px-3 py-3">
                    <span className="font-['Inter'] text-[15px] font-[500] leading-[20px] text-[#15171a]">
                      Juliana Prado
                    </span>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                      4 atendimentos · R$ 860
                    </span>
                  </div>
                  <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch border-l border-solid border-[#e3e5e9] px-3 py-3">
                    <span className="font-['Inter'] text-[15px] font-[500] leading-[20px] text-[#15171a]">
                      Renata Alves
                    </span>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                      5 atendimentos · R$ 920
                    </span>
                  </div>
                  <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch border-l border-solid border-[#e3e5e9] px-3 py-3">
                    <span className="font-['Inter'] text-[15px] font-[500] leading-[20px] text-[#15171a]">
                      Bianca Souza
                    </span>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                      6 atendimentos · R$ 840
                    </span>
                  </div>
                </div>
                <div className="flex w-full items-start relative">
                  <div className="flex w-16 flex-none flex-col items-start">
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        08:00
                      </span>
                    </div>
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        09:00
                      </span>
                    </div>
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        10:00
                      </span>
                    </div>
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        11:00
                      </span>
                    </div>
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        12:00
                      </span>
                    </div>
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        13:00
                      </span>
                    </div>
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        14:00
                      </span>
                    </div>
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        15:00
                      </span>
                    </div>
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        16:00
                      </span>
                    </div>
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        17:00
                      </span>
                    </div>
                    <div className="flex h-16 w-full flex-none items-start px-3 pt-1">
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                        18:00
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-start absolute left-16 right-0 top-0">
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e9]" />
                    <div className="flex h-8 w-full flex-none items-start border-t border-solid border-[#e3e5e966]" />
                  </div>
                  <div className="flex min-w-[0px] grow shrink-0 basis-0 items-start self-stretch relative">
                    <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start border-l border-solid border-[#e3e5e9] px-1">
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#2f8f5b]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <div className="flex w-full items-center justify-between gap-1">
                              <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                                Sônia Prates
                              </span>
                              <span className="whitespace-nowrap font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#22704a] rounded-[4px] bg-[#EAF4EE] px-1.5">
                                Pago · Cartão
                              </span>
                            </div>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Escova · 08:00–09:00
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#2f8f5b]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <div className="flex w-full items-center justify-between gap-1">
                              <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                                Ana Ferreira
                              </span>
                              <span className="whitespace-nowrap font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#22704a] rounded-[4px] bg-[#EAF4EE] px-1.5">
                                Pago · Pix
                              </span>
                            </div>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Corte + escova · 09:00–10:00
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-32 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#15171a] bg-white shadow-md h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Marta Lins
                            </span>
                            <span className="whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                              Coloração raiz
                            </span>
                            <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                              10:00–12:00
                            </span>
                            <span className="font-['Inter'] text-[11px] font-[500] leading-[16px] text-white mt-1 rounded-[4px] bg-[#15171A] px-1.5">
                              Em atendimento
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex items-center justify-center rounded-[6px] border border-dashed border-[#d5d8dd] bg-[#f4f5f7] h-full w-full">
                          <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                            Almoço
                          </span>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Luiza Moraes
                            </span>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Corte feminino · 13:00–14:00
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-8 w-full flex-none items-start" />
                      <div className="flex h-12 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#9aa0a8]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start self-stretch px-2 py-1">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Paula Dias
                            </span>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Hidratação · 14:30–15:15 · pendente
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-12 w-full flex-none items-start" />
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex items-center justify-center gap-1 rounded-[6px] h-full w-full hover:bg-[#F4F5F7]">
                          <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                            Livre · 16:00–17:00
                          </span>
                          <FeatherPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#6b7078]" />
                        </div>
                      </div>
                      <div className="flex h-24 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Renata Gomes
                            </span>
                            <span className="whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                              Escova progressiva
                            </span>
                            <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                              17:00–18:30
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-8 w-full flex-none items-start" />
                    </div>
                    <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start border-l border-solid border-[#e3e5e9] px-1">
                      <div className="flex h-8 w-full flex-none items-start" />
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#2f8f5b]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <div className="flex w-full items-center justify-between gap-1">
                              <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                                Carla Mendes
                              </span>
                              <span className="whitespace-nowrap font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#22704a] rounded-[4px] bg-[#EAF4EE] px-1.5">
                                Pago · Cartão
                              </span>
                            </div>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Corte + franja · 08:30–09:30
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#2f8f5b]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <div className="flex w-full items-center justify-between gap-1">
                              <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                                Beatriz Nunes
                              </span>
                              <span className="whitespace-nowrap font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#22704a] rounded-[4px] bg-[#EAF4EE] px-1.5">
                                Pago · Pix
                              </span>
                            </div>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Escova modelada · 09:30–10:30
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-8 w-full flex-none items-start" />
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Fernanda Lopes
                            </span>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Corte · 11:00–12:00
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start" />
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex items-center justify-center rounded-[6px] border border-dashed border-[#d5d8dd] bg-[#f4f5f7] h-full w-full">
                          <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                            Almoço
                          </span>
                        </div>
                      </div>
                      <div className="flex h-32 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Tatiane Ribeiro
                            </span>
                            <span className="whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                              Mechas + tonalização
                            </span>
                            <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                              14:00–16:00
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-48 w-full flex-none items-start" />
                    </div>
                    <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start border-l border-solid border-[#e3e5e9] px-1">
                      <div className="flex h-16 w-full flex-none items-start" />
                      <div className="flex h-24 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#2f8f5b]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Joana Pires
                            </span>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Hidratação + escova · 09:00–10:30
                            </span>
                            <span className="font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#22704a] mt-1 rounded-[4px] bg-[#EAF4EE] px-1.5">
                              Pago · Dinheiro
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Larissa Melo
                            </span>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Corte · 10:30–11:30
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-8 w-full flex-none items-start" />
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex items-center justify-center rounded-[6px] border border-dashed border-[#d5d8dd] bg-[#f4f5f7] h-full w-full">
                          <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                            Almoço
                          </span>
                        </div>
                      </div>
                      <div className="flex h-32 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Helena Castro
                            </span>
                            <span className="whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                              Coloração completa
                            </span>
                            <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                              13:00–15:00
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start" />
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#9aa0a8]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Débora Lima
                            </span>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Corte + escova · 16:00–17:00 · pendente
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Vanessa Torres
                            </span>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Escova · 17:00–18:00
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start" />
                    </div>
                    <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start border-l border-solid border-[#e3e5e9] px-1">
                      <div className="flex h-8 w-full flex-none items-start" />
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#2f8f5b]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <div className="flex w-full items-center justify-between gap-1">
                              <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                                Sílvia Ramos
                              </span>
                              <span className="whitespace-nowrap font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#22704a] rounded-[4px] bg-[#EAF4EE] px-1.5">
                                Pago · Pix
                              </span>
                            </div>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Corte · 08:30–09:30
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#2f8f5b]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <div className="flex w-full items-center justify-between gap-1">
                              <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                                Rita Oliveira
                              </span>
                              <span className="whitespace-nowrap font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#22704a] rounded-[4px] bg-[#EAF4EE] px-1.5">
                                Pago · Cartão
                              </span>
                            </div>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Escova · 09:30–10:30
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-8 w-full flex-none items-start" />
                      <div className="flex h-32 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Cláudia Rezende
                            </span>
                            <span className="whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                              Escova progressiva
                            </span>
                            <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                              11:00–13:00
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex items-center justify-center rounded-[6px] border border-dashed border-[#d5d8dd] bg-[#f4f5f7] h-full w-full">
                          <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                            Almoço
                          </span>
                        </div>
                      </div>
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Priscila Alves
                            </span>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Corte · 14:00–15:00
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-8 w-full flex-none items-start" />
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#9aa0a8]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Lúcia Martins
                            </span>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Tratamento · 15:30–16:30 · pendente
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex h-24 w-full flex-none items-start" />
                      <div className="flex h-16 w-full flex-none items-start px-0.5 py-0.5">
                        <div className="flex overflow-hidden rounded-[6px] border border-solid border-[#e3e5e9] bg-white h-full w-full items-stretch">
                          <div className="flex w-[3px] flex-none items-start self-stretch bg-[#15171a]" />
                          <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-0.5 self-stretch px-2 py-1.5">
                            <span className="whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                              Aline Barros
                            </span>
                            <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate tabular-nums">
                              Corte + escova · 18:00–19:00
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center absolute left-0 right-0 top-[162px]">
                    <div className="flex w-16 flex-none items-center justify-end pr-1">
                      <span className="font-['Inter'] text-[11px] font-[600] leading-[16px] text-white rounded-[4px] bg-[#D93F3F] px-1 tabular-nums">
                        10:40
                      </span>
                    </div>
                    <div className="flex h-0.5 grow shrink-0 basis-0 items-start bg-[#d93f3f]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <aside className="flex w-80 flex-none flex-col items-start gap-5 self-stretch border-l border-solid border-[#e3e5e9] bg-white px-5 py-5 mobile:hidden">
            <div className="flex w-full items-start justify-between">
              <div className="flex flex-col items-start gap-1">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Atendimento selecionado
                </span>
                <span className="font-['Inter'] text-[18px] font-[600] leading-[24px] text-[#15171a]">
                  Marta Lins
                </span>
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                  (11) 98472-3051
                </span>
              </div>
              <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[6px] hover:bg-[#F4F5F7]">
                <FeatherX className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#6b7078]" />
              </div>
            </div>
            <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-white rounded-[4px] bg-[#15171A] px-2 py-0.5">
              Em atendimento
            </span>
            <div className="flex w-full flex-col items-start border-t border-solid border-[#e3e5e9]">
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2.5">
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                  Serviço
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                  Coloração raiz
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2.5">
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                  Profissional
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                  Camila Rocha
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2.5">
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                  Horário
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                  10:00–12:00
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2.5">
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                  Valor
                </span>
                <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a] tabular-nums">
                  R$ 280,00
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] py-2.5">
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                  Pagamento
                </span>
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#6b7078]">
                  Em aberto
                </span>
              </div>
            </div>
            <div className="flex w-full flex-col items-start gap-1.5">
              <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                Observações
              </span>
              <span className="font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#15171a]">
                Fórmula da última visita: 6.1 + 20 vol. Sensibilidade no couro
                cabeludo, usar protetor.
              </span>
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                Última visita em 12 de março · 14 visitas
              </span>
            </div>
            <div className="flex w-full grow shrink-0 basis-0 flex-col items-start justify-end gap-2">
              <div className="flex h-8 w-full flex-none items-center justify-center gap-2 rounded-[6px] border border-solid border-[#15171a] bg-white">
                <FeatherCheck className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#15171a]" />
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                  Finalizar e cobrar
                </span>
              </div>
              <div className="flex w-full items-center gap-2">
                <div className="flex h-8 grow shrink-0 basis-0 items-center justify-center rounded-[6px] border border-solid border-[#e3e5e9]">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Remarcar
                  </span>
                </div>
                <div className="flex h-8 grow shrink-0 basis-0 items-center justify-center rounded-[6px] border border-solid border-[#e3e5e9]">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#b3302f]">
                    Cancelar
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Agenda;
