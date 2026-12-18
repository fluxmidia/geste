import { Sidebar } from "../Sidebar";
import { FeatherCalendar } from "@subframe/core";
import { FeatherPlus } from "@subframe/core";
import { FeatherScissors } from "@subframe/core";
import { FeatherSearch } from "@subframe/core";
import { FeatherUserCheck } from "@subframe/core";
import { FeatherUsers } from "@subframe/core";
import { FeatherWallet } from "@subframe/core";

function Servicos() {
  return (
    <div className="flex h-full w-full bg-[#f4f5f7] items-stretch">
      <Sidebar active="servicos" />
      <main className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start self-stretch">
        <header className="flex w-full flex-wrap items-center justify-between border-b border-solid border-[#e3e5e9] bg-white px-6 py-4 gap-4 mobile:px-4">
          <div className="flex gap-3 items-baseline">
            <h1 className="font-['Inter'] text-[22px] font-[600] leading-[28px] tracking-[-0.01em] text-[#15171a]">
              Serviços
            </h1>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078] tabular-nums">
              15 serviços
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 mobile:w-full">
            <div className="flex h-8 items-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 w-60 flex-none shrink mobile:w-full">
              <FeatherSearch className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#6b7078]" />
              <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                Buscar serviço…
              </span>
            </div>
            <div className="flex h-8 items-center gap-2 rounded-[6px] bg-[#15171a] px-3">
              <FeatherPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-white" />
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-white">
                Novo serviço
              </span>
            </div>
          </div>
        </header>
        <div className="flex w-full flex-col items-start gap-4 px-6 py-5 mobile:px-4">
          <div className="flex w-full flex-wrap items-center justify-between gap-3">
            <div className="flex h-8 flex-wrap items-center gap-0.5 rounded-[6px] bg-[#e9ebee] px-0.5 py-0.5 mobile:h-auto mobile:flex-none mobile:w-full">
              <div className="flex h-7 items-center rounded-[5px] bg-white px-3 shadow-sm">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                  Todos
                </span>
              </div>
              <div className="flex h-7 items-center rounded-[5px] px-3">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#4a4f57]">
                  Cortes
                </span>
              </div>
              <div className="flex h-7 items-center rounded-[5px] px-3">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#4a4f57]">
                  Coloração
                </span>
              </div>
              <div className="flex h-7 items-center rounded-[5px] px-3">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#4a4f57]">
                  Escova e finalização
                </span>
              </div>
              <div className="flex h-7 items-center rounded-[5px] px-3">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#4a4f57]">
                  Tratamentos
                </span>
              </div>
              <div className="flex h-7 items-center rounded-[5px] px-3">
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#4a4f57]">
                  Química
                </span>
              </div>
            </div>
            <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
              Comissão calculada sobre o valor cobrado
            </span>
          </div>
          <div className="flex w-full flex-col items-start rounded-[8px] border border-solid border-[#e3e5e9] bg-white overflow-x-auto">
            <div className="flex w-full min-w-[920px] flex-col items-start">
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-2.5">
                <span className="grow shrink-0 basis-0 font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                  Serviço
                </span>
                <span className="w-24 flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                  Duração
                </span>
                <span className="w-36 flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078] text-right">
                  Preço
                </span>
                <span className="w-20 flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078] text-right">
                  Comissão
                </span>
                <span className="w-32 flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                  Profissionais
                </span>
                <span className="w-20 flex-none font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                  Status
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] bg-[#f9fafb] px-5 py-2">
                <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                  Cortes
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  3 serviços
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Corte feminino
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Lavagem, corte e finalização simples
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  1h
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 120,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  40%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      CR
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      JP
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      RA
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Corte masculino
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Máquina e tesoura, com lavagem
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  40min
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 70,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  40%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      RA
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Corte infantil
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Até 10 anos
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  30min
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 60,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  40%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      JP
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      RA
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#6b7078]">
                  Pausado
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] bg-[#f9fafb] px-5 py-2">
                <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                  Coloração
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  4 serviços
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Coloração raiz
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Retoque de até 3 cm, tinta inclusa
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  2h
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 280,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  35%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      CR
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      BS
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Coloração completa
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Raiz ao comprimento, valor varia com o volume
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  2h 30min
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078]">
                    a partir de
                  </span>
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 380,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  35%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      CR
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      BS
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Mechas e luzes
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Papel ou touca, com tonalização
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  4h
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078]">
                    a partir de
                  </span>
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 650,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  35%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      CR
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Tonalização
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Matização de loiros e reflexos
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  45min
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 150,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  35%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      CR
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      BS
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      JP
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] bg-[#f9fafb] px-5 py-2">
                <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                  Escova e finalização
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  3 serviços
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Escova
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Lisa ou modelada, com lavagem
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  45min
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078]">
                    a partir de
                  </span>
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 75,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  40%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      JP
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      RA
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      BS
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Penteado
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Festas e eventos, prova não inclusa
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  1h 30min
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078]">
                    a partir de
                  </span>
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 220,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  45%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      JP
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Babyliss
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Cachos modelados no ferro
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  1h
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 110,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  40%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      JP
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      BS
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] bg-[#f9fafb] px-5 py-2">
                <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                  Tratamentos
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  3 serviços
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Hidratação
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Máscara nutritiva com escova simples
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  45min
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 130,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  40%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      JP
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      RA
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      BS
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Cauterização
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Reconstrução para fios danificados
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  1h 15min
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 180,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  40%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      RA
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      BS
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Botox capilar
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Redução de volume e frizz, sem formol
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  2h
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078]">
                    a partir de
                  </span>
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 250,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  35%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      BS
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] bg-[#f9fafb] px-5 py-2">
                <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
                  Química
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  2 serviços
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Progressiva
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Alisamento com ácidos, valor por comprimento
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  3h 30min
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078]">
                    a partir de
                  </span>
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 420,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  30%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      CR
                    </span>
                  </div>
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      BS
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#23704a]">
                  Ativo
                </span>
              </div>
              <div className="flex w-full items-center gap-4 px-5 py-3 hover:bg-[#f9fafb]">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Relaxamento
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                    Para cachos e crespos, mantém a curvatura
                  </span>
                </div>
                <span className="w-24 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] tabular-nums">
                  2h 30min
                </span>
                <div className="flex w-36 flex-none flex-col items-end">
                  <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a] tabular-nums">
                    R$ 300,00
                  </span>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] text-right tabular-nums">
                  30%
                </span>
                <div className="flex w-32 flex-none items-center gap-1">
                  <div className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-solid border-[#e3e5e9] bg-[#f4f5f7]">
                    <span className="font-['Inter'] text-[10px] font-[600] leading-[12px] text-[#15171a]">
                      BS
                    </span>
                  </div>
                </div>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#6b7078]">
                  Pausado
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Servicos;
