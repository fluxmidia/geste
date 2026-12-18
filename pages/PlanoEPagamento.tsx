import { Sidebar } from "../Sidebar";
import { FeatherCalendar } from "@subframe/core";
import { FeatherScissors } from "@subframe/core";
import { FeatherSettings } from "@subframe/core";
import { FeatherUserCheck } from "@subframe/core";
import { FeatherUsers } from "@subframe/core";
import { FeatherWallet } from "@subframe/core";

function PlanoEPagamento() {
  return (
    <div className="flex h-full w-full gap-2 bg-[#f4f5f7] items-stretch">
      <Sidebar active="configuracoes" />
      <main className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start self-stretch">
        <header className="flex w-full flex-col items-start gap-3 border-b border-solid border-[#e3e5e9] bg-white px-6 pt-4 mobile:px-4">
          <h1 className="font-['Inter'] text-[22px] font-[600] leading-[28px] tracking-[-0.01em] text-[#15171a]">
            Configurações
          </h1>
          <div className="flex w-full items-end gap-6 overflow-x-auto">
            <div className="flex items-center border-b-2 border-solid border-transparent pb-2.5 flex-none">
              <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#6b7078]">
                Salão
              </span>
            </div>
            <div className="flex items-center border-b-2 border-solid border-transparent pb-2.5 flex-none">
              <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#6b7078]">
                Horários
              </span>
            </div>
            <div className="flex items-center border-b-2 border-solid border-transparent pb-2.5 flex-none">
              <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#6b7078]">
                Notificações
              </span>
            </div>
            <div className="flex items-center border-b-2 border-solid border-[#15171a] pb-2.5 flex-none">
              <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                Plano e pagamento
              </span>
            </div>
            <div className="flex items-center border-b-2 border-solid border-transparent pb-2.5 flex-none">
              <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#6b7078]">
                Usuários
              </span>
            </div>
          </div>
        </header>
        <div className="flex w-full flex-col items-start px-6 py-6 mobile:px-4">
          <div className="flex w-full max-w-[880px] flex-col items-start gap-5">
            <div className="flex w-full flex-col items-start gap-3 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-5 py-4">
              <div className="flex w-full flex-wrap justify-between items-baseline gap-2">
                <span className="font-['Inter'] text-[16px] font-[600] leading-[22px] text-[#15171a]">
                  Seu teste grátis termina em 9 dias
                </span>
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                  5 de 14 dias usados
                </span>
              </div>
              <div className="flex h-1.5 w-full flex-none items-start overflow-hidden rounded-full bg-[#e3e5e9]">
                <div className="flex items-start rounded-full bg-[#15171a] h-full w-[36%] flex-none" />
              </div>
              <span className="font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#6b7078]">
                Escolha um plano para continuar usando depois de 27 de dezembro.
              </span>
            </div>
            <div className="flex w-full flex-col items-start gap-4 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-5 py-5">
              <div className="flex w-full flex-wrap items-center justify-between gap-3">
                <span className="font-['Inter'] text-[16px] font-[600] leading-[22px] text-[#15171a]">
                  Escolha seu plano
                </span>
                <div className="flex h-8 items-center gap-0.5 rounded-[6px] bg-[#f4f5f7] px-0.5 py-0.5">
                  <div className="flex h-7 items-center rounded-[5px] bg-white px-3 shadow-sm">
                    <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                      Mensal
                    </span>
                  </div>
                  <div className="flex h-7 items-center rounded-[5px] px-3">
                    <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#6b7078]">
                      Anual (2 meses grátis)
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex w-full gap-3 items-stretch mobile:flex-col">
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-3 rounded-[8px] border border-solid border-[#e3e5e9] px-4 py-4">
                  <div className="flex w-full items-center justify-between">
                    <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                      Solo
                    </span>
                    <div className="flex h-4 w-4 flex-none items-start rounded-full border border-solid border-[#9aa0a8]" />
                  </div>
                  <span className="font-['Inter'] text-[24px] font-[600] leading-[30px] text-[#15171a] tabular-nums">
                    R$ 49/mês
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                    ou R$ 490/ano
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#15171a]">
                    1 profissional
                  </span>
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-3 rounded-[8px] border-2 border-solid border-[#15171a] px-4 py-4">
                  <div className="flex w-full items-center justify-between">
                    <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                      Salão
                    </span>
                    <div className="flex h-4 w-4 flex-none items-center justify-center rounded-full border-[5px] border-solid border-[#15171a] bg-white" />
                  </div>
                  <span className="font-['Inter'] text-[24px] font-[600] leading-[30px] text-[#15171a] tabular-nums">
                    R$ 99/mês
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                    ou R$ 990/ano
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#15171a]">
                    Até 5 profissionais
                  </span>
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-3 rounded-[8px] border border-solid border-[#e3e5e9] px-4 py-4">
                  <div className="flex w-full items-center justify-between">
                    <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                      Rede
                    </span>
                    <div className="flex h-4 w-4 flex-none items-start rounded-full border border-solid border-[#9aa0a8]" />
                  </div>
                  <span className="font-['Inter'] text-[24px] font-[600] leading-[30px] text-[#15171a] tabular-nums">
                    R$ 199/mês
                  </span>
                  <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                    ou R$ 1.990/ano
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#15171a]">
                    Profissionais ilimitadas, várias unidades
                  </span>
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col items-start gap-4 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-5 py-5">
              <span className="font-['Inter'] text-[16px] font-[600] leading-[22px] text-[#15171a]">
                Forma de pagamento
              </span>
              <div className="flex w-full flex-wrap items-center gap-2">
                <div className="flex h-9 items-center gap-2 rounded-[6px] border border-solid border-[#15171a] px-3">
                  <div className="flex h-4 w-4 flex-none items-start rounded-full border-[5px] border-solid border-[#15171a] bg-white" />
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Cartão de crédito
                  </span>
                </div>
                <div className="flex h-9 items-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] px-3 hover:bg-[#F4F5F7]">
                  <div className="flex h-4 w-4 flex-none items-start rounded-full border border-solid border-[#9aa0a8]" />
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Pix
                  </span>
                </div>
                <div className="flex h-9 items-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] px-3 hover:bg-[#F4F5F7]">
                  <div className="flex h-4 w-4 flex-none items-start rounded-full border border-solid border-[#9aa0a8]" />
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Boleto
                  </span>
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-3">
                <div className="flex w-full flex-col items-start gap-1.5">
                  <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                    Número do cartão
                  </span>
                  <input
                    className="h-9 w-full flex-none rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] outline-none placeholder:text-neutral-400"
                    placeholder="0000 0000 0000 0000"
                    type="text"
                  />
                </div>
                <div className="flex w-full items-start gap-3 mobile:flex-col">
                  <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1.5">
                    <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                      Validade
                    </span>
                    <input
                      className="h-9 w-full flex-none rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] outline-none placeholder:text-neutral-400"
                      placeholder="MM/AA"
                      type="text"
                    />
                  </div>
                  <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1.5">
                    <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                      CVV
                    </span>
                    <input
                      className="h-9 w-full flex-none rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] outline-none placeholder:text-neutral-400"
                      placeholder="123"
                      type="text"
                    />
                  </div>
                  <div className="flex flex-col items-start gap-1.5 grow-[2] shrink-0 basis-0 mobile:w-full mobile:flex-none">
                    <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                      Nome no cartão
                    </span>
                    <input
                      className="h-9 w-full flex-none rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a] outline-none placeholder:text-neutral-400"
                      placeholder="Como está impresso no cartão"
                      type="text"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex w-full flex-wrap items-center justify-between rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-5 py-4 gap-4">
              <div className="flex flex-col items-start gap-1">
                <span className="font-['Inter'] text-[16px] font-[600] leading-[22px] text-[#15171a] tabular-nums">
                  Total hoje R$ 99,00 · renova em 27 de jan.
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  Cancele quando quiser. Sem multa.
                </span>
              </div>
              <div className="flex h-9 items-center rounded-[6px] bg-[#15171a] px-4 mobile:justify-center mobile:w-full">
                <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-white">
                  Assinar plano Salão
                </span>
              </div>
            </div>
            <div className="flex w-full flex-col items-start rounded-[8px] border border-solid border-[#e3e5e9] bg-white">
              <div className="flex w-full items-center border-b border-solid border-[#e3e5e9] px-5 py-3">
                <span className="font-['Inter'] text-[16px] font-[600] leading-[22px] text-[#15171a]">
                  Histórico de cobranças
                </span>
              </div>
              <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-2 mobile:hidden">
                <span className="w-28 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#6b7078]">
                  DATA
                </span>
                <span className="grow shrink-0 basis-0 font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#6b7078]">
                  DESCRIÇÃO
                </span>
                <span className="w-28 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#6b7078]">
                  FORMA
                </span>
                <span className="w-24 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#6b7078] text-right">
                  VALOR
                </span>
              </div>
              <div className="flex w-full flex-col items-center justify-center gap-1 px-5 py-8">
                <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                  Nenhuma cobrança ainda.
                </span>
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] text-center">
                  Suas faturas e recibos aparecem aqui depois da primeira
                  cobrança.
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default PlanoEPagamento;
