import { Sidebar } from "../Sidebar";
import { FeatherCalendar } from "@subframe/core";
import { FeatherCheck } from "@subframe/core";
import { FeatherChevronDown } from "@subframe/core";
import { FeatherChevronLeft } from "@subframe/core";
import { FeatherChevronRight } from "@subframe/core";
import { FeatherPlus } from "@subframe/core";
import { FeatherScissors } from "@subframe/core";
import { FeatherSearch } from "@subframe/core";
import { FeatherSettings } from "@subframe/core";
import { FeatherUserCheck } from "@subframe/core";
import { FeatherUsers } from "@subframe/core";
import { FeatherWallet } from "@subframe/core";

function AgendaPrimeiroAcesso({
  onNewAppointment,
  onSetup,
}: {
  onNewAppointment: () => void;
  onSetup: () => void;
}) {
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
            <div className="flex w-full flex-col items-start gap-4 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-6 py-5">
              <div className="flex w-full items-center justify-between gap-4 mobile:flex-col mobile:items-start">
                <div className="flex flex-col items-start gap-1">
                  <span className="font-['Inter'] text-[16px] font-[600] leading-[22px] text-[#15171a]">
                    Deixe o salão pronto para agendar
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Leva uns 10 minutos. Dá para mudar tudo depois.
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    1 de 4
                  </span>
                  <div className="flex h-1.5 w-32 flex-none items-start rounded-full bg-[#e3e5e9]">
                    <div className="flex h-1.5 w-8 flex-none items-start rounded-full bg-[#15171a]" />
                  </div>
                </div>
              </div>
              <div className="flex w-full flex-col items-start border-t border-solid border-[#e3e5e9]">
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] py-3">
                  <div className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#15171a]">
                    <FeatherCheck className="font-['Figtree'] text-[12px] font-[400] leading-[16px] text-white" />
                  </div>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
                    Criar a conta do salão
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Feito
                  </span>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] py-3">
                  <div className="flex h-5 w-5 flex-none items-center justify-center rounded-full border border-solid border-[#9aa0a8]" />
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Definir o horário de funcionamento
                  </span>
                  <div className="flex h-8 cursor-pointer items-center rounded-[6px] border border-solid border-[#e3e5e9] px-3 hover:bg-[#F4F5F7]" onClick={onSetup}>
                    <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                      Definir
                    </span>
                  </div>
                </div>
                <div className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] py-3">
                  <div className="flex h-5 w-5 flex-none items-center justify-center rounded-full border border-solid border-[#9aa0a8]" />
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Cadastrar os serviços e preços
                  </span>
                  <div className="flex h-8 cursor-pointer items-center rounded-[6px] border border-solid border-[#e3e5e9] px-3 hover:bg-[#F4F5F7]" onClick={onSetup}>
                    <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                      Cadastrar
                    </span>
                  </div>
                </div>
                <div className="flex w-full items-center gap-3 py-3">
                  <div className="flex h-5 w-5 flex-none items-center justify-center rounded-full border border-solid border-[#9aa0a8]" />
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                    Adicionar as profissionais da equipe
                  </span>
                  <div className="flex h-8 cursor-pointer items-center rounded-[6px] border border-solid border-[#e3e5e9] px-3 hover:bg-[#F4F5F7]" onClick={onSetup}>
                    <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                      Adicionar
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex w-full grow shrink-0 basis-0 flex-col items-center justify-center gap-4 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-6 py-24">
              <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[#f4f5f7]">
                <FeatherCalendar className="font-['Figtree'] text-[22px] font-[400] leading-[28px] text-[#15171a]" />
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="font-['Inter'] text-[18px] font-[600] leading-[24px] text-[#15171a] text-center">
                  Nenhum horário marcado hoje
                </span>
                <span className="max-w-[420px] font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078] text-center">
                  Quando você marcar o primeiro atendimento, ele aparece aqui na
                  coluna da profissional, no horário certo.
                </span>
              </div>
              <div className="flex items-center gap-2 mobile:flex-col">
                <div className="flex h-8 cursor-pointer items-center gap-2 rounded-[6px] border border-solid border-[#15171a] bg-white px-3 hover:bg-[#F4F5F7]" onClick={onNewAppointment}>
                  <FeatherPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#15171a]" />
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Marcar primeiro atendimento
                  </span>
                </div>
                <div className="flex h-8 items-center rounded-[6px] px-3 hover:bg-[#F4F5F7]">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Importar clientes de planilha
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

export default AgendaPrimeiroAcesso;
