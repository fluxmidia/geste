import { Sidebar } from "../Sidebar";
import { FeatherCalendar } from "@subframe/core";
import { FeatherChevronLeft } from "@subframe/core";
import { FeatherChevronRight } from "@subframe/core";
import { FeatherDownload } from "@subframe/core";
import { FeatherPlus } from "@subframe/core";
import { FeatherScissors } from "@subframe/core";
import { FeatherUserCheck } from "@subframe/core";
import { FeatherUsers } from "@subframe/core";
import { FeatherWallet } from "@subframe/core";

function Financeiro() {
  return (
    <div className="flex h-full w-full bg-[#f4f5f7] items-stretch">
      <Sidebar active="financeiro" />
      <main className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start self-stretch">
        <header className="flex w-full flex-wrap items-center justify-between border-b border-solid border-[#e3e5e9] bg-white px-6 py-4 gap-4 mobile:px-4">
          <div className="flex gap-3 items-baseline">
            <h1 className="font-['Inter'] text-[22px] font-[600] leading-[28px] tracking-[-0.01em] text-[#15171a]">
              Financeiro
            </h1>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
              Maio 2026
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[6px] border border-solid border-[#e3e5e9] bg-white">
              <FeatherChevronLeft className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#15171a]" />
            </div>
            <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[6px] border border-solid border-[#e3e5e9] bg-white">
              <FeatherChevronRight className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#15171a]" />
            </div>
            <div className="flex h-8 items-center gap-2 rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3">
              <FeatherDownload className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#15171a]" />
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Exportar
              </span>
            </div>
            <div className="flex h-8 items-center gap-2 rounded-[6px] bg-[#15171a] px-3">
              <FeatherPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-white" />
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-white">
                Lançar despesa
              </span>
            </div>
          </div>
        </header>
        <div className="flex w-full flex-col items-start gap-4 px-6 py-5 mobile:px-4">
          <div className="flex w-full flex-wrap rounded-[8px] border border-solid border-[#e3e5e9] bg-white items-stretch">
            <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 px-5 py-3 mobile:basis-[50%]">
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                Faturamento
              </span>
              <span className="whitespace-nowrap font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums mobile:text-[17px] mobile:leading-[24px] mobile:tracking-normal">
                R$ 48.320,00
              </span>
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#2f8f5b] tabular-nums">
                +8,4% vs abril
              </span>
            </div>
            <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-l border-solid border-[#e3e5e9] px-5 py-3 mobile:basis-[50%]">
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                Despesas
              </span>
              <span className="whitespace-nowrap font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums mobile:text-[17px] mobile:leading-[24px] mobile:tracking-normal">
                R$ 19.870,00
              </span>
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                +2,1% vs abril
              </span>
            </div>
            <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-l border-solid border-[#e3e5e9] px-5 py-3 mobile:basis-[50%] mobile:border-l-0 mobile:border-t">
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                Comissões
              </span>
              <span className="whitespace-nowrap font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums mobile:text-[17px] mobile:leading-[24px] mobile:tracking-normal">
                R$ 14.496,00
              </span>
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                30% do faturamento
              </span>
            </div>
            <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-l border-solid border-[#e3e5e9] px-5 py-3 mobile:basis-[50%] mobile:border-t">
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                Lucro
              </span>
              <span className="whitespace-nowrap font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums mobile:text-[17px] mobile:leading-[24px] mobile:tracking-normal">
                R$ 13.954,00
              </span>
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#2f8f5b] tabular-nums">
                +19,6% vs abril
              </span>
            </div>
            <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1 border-l border-solid border-[#e3e5e9] px-5 py-3 mobile:basis-[100%] mobile:border-l-0 mobile:border-t">
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                Ticket médio
              </span>
              <span className="whitespace-nowrap font-['Inter'] text-[20px] font-[600] leading-[28px] text-[#15171a] tabular-nums mobile:text-[17px] mobile:leading-[24px] mobile:tracking-normal">
                R$ 154,00
              </span>
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                314 atendimentos
              </span>
            </div>
          </div>
          <div className="flex w-full gap-4 items-stretch mobile:flex-col">
            <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-4 self-stretch rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-5 py-4">
              <div className="flex w-full justify-between items-baseline">
                <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                  Faturamento por dia
                </span>
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] mobile:hidden">
                  Fechado aos domingos e segundas
                </span>
              </div>
              <div className="flex w-full gap-3 items-stretch">
                <div className="flex h-[180px] flex-col items-end justify-between flex-none">
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[12px] text-[#6b7078] tabular-nums">
                    4 mil
                  </span>
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[12px] text-[#6b7078] tabular-nums">
                    3 mil
                  </span>
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[12px] text-[#6b7078] tabular-nums">
                    2 mil
                  </span>
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[12px] text-[#6b7078] tabular-nums">
                    1 mil
                  </span>
                  <span className="font-['Inter'] text-[11px] font-[400] leading-[12px] text-[#6b7078] tabular-nums">
                    0
                  </span>
                </div>
                <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start gap-2 self-stretch">
                  <svg
                    className="text-body font-body text-default-font w-full h-[180px]"
                    width="1em"
                    height="1em"
                    viewBox="0 0 620 180"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 0 L620 0"
                      fill="rgb(0 0 0)"
                      stroke="rgb(227 229 233)"
                      strokeWidth="1"
                      strokeLinecap="butt"
                      strokeLinejoin="miter"
                    />
                    <path
                      d="M0 45 L620 45"
                      fill="rgb(0 0 0)"
                      stroke="rgb(227 229 233)"
                      strokeWidth="1"
                      strokeLinecap="butt"
                      strokeLinejoin="miter"
                    />
                    <path
                      d="M0 90 L620 90"
                      fill="rgb(0 0 0)"
                      stroke="rgb(227 229 233)"
                      strokeWidth="1"
                      strokeLinecap="butt"
                      strokeLinejoin="miter"
                    />
                    <path
                      d="M0 135 L620 135"
                      fill="rgb(0 0 0)"
                      stroke="rgb(227 229 233)"
                      strokeWidth="1"
                      strokeLinecap="butt"
                      strokeLinejoin="miter"
                    />
                    <path
                      d="M0 180 L620 180"
                      fill="rgb(0 0 0)"
                      stroke="rgb(227 229 233)"
                      strokeWidth="1"
                      strokeLinecap="butt"
                      strokeLinejoin="miter"
                    />
                    <rect
                      x="4"
                      y="178"
                      width="12"
                      height="2"
                      rx="0"
                      ry="0"
                      fill="rgb(227 229 233)"
                    />
                    <rect
                      x="24"
                      y="53.1"
                      width="12"
                      height="126.9"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="44"
                      y="178"
                      width="12"
                      height="2"
                      rx="0"
                      ry="0"
                      fill="rgb(227 229 233)"
                    />
                    <rect
                      x="64"
                      y="178"
                      width="12"
                      height="2"
                      rx="0"
                      ry="0"
                      fill="rgb(227 229 233)"
                    />
                    <rect
                      x="84"
                      y="95.5"
                      width="12"
                      height="84.5"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="104"
                      y="104.8"
                      width="12"
                      height="75.2"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="124"
                      y="76"
                      width="12"
                      height="104"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="144"
                      y="59.4"
                      width="12"
                      height="120.6"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="164"
                      y="41.8"
                      width="12"
                      height="138.2"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="184"
                      y="178"
                      width="12"
                      height="2"
                      rx="0"
                      ry="0"
                      fill="rgb(227 229 233)"
                    />
                    <rect
                      x="204"
                      y="178"
                      width="12"
                      height="2"
                      rx="0"
                      ry="0"
                      fill="rgb(227 229 233)"
                    />
                    <rect
                      x="224"
                      y="102.4"
                      width="12"
                      height="77.6"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="244"
                      y="105.4"
                      width="12"
                      height="74.6"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="264"
                      y="106.5"
                      width="12"
                      height="73.5"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="284"
                      y="76.9"
                      width="12"
                      height="103.1"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="304"
                      y="45.4"
                      width="12"
                      height="134.6"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="324"
                      y="178"
                      width="12"
                      height="2"
                      rx="0"
                      ry="0"
                      fill="rgb(227 229 233)"
                    />
                    <rect
                      x="344"
                      y="178"
                      width="12"
                      height="2"
                      rx="0"
                      ry="0"
                      fill="rgb(227 229 233)"
                    />
                    <rect
                      x="364"
                      y="84"
                      width="12"
                      height="96"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="384"
                      y="96.1"
                      width="12"
                      height="83.9"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="404"
                      y="74"
                      width="12"
                      height="106"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="424"
                      y="75"
                      width="12"
                      height="105"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="444"
                      y="53.8"
                      width="12"
                      height="126.2"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="464"
                      y="178"
                      width="12"
                      height="2"
                      rx="0"
                      ry="0"
                      fill="rgb(227 229 233)"
                    />
                    <rect
                      x="484"
                      y="178"
                      width="12"
                      height="2"
                      rx="0"
                      ry="0"
                      fill="rgb(227 229 233)"
                    />
                    <rect
                      x="504"
                      y="85.4"
                      width="12"
                      height="94.6"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="524"
                      y="84.6"
                      width="12"
                      height="95.4"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="544"
                      y="92.8"
                      width="12"
                      height="87.2"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="564"
                      y="64.9"
                      width="12"
                      height="115.1"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="584"
                      y="27.9"
                      width="12"
                      height="152.1"
                      rx="2"
                      ry="2"
                      fill="rgb(21 23 26)"
                    />
                    <rect
                      x="604"
                      y="178"
                      width="12"
                      height="2"
                      rx="0"
                      ry="0"
                      fill="rgb(227 229 233)"
                    />
                  </svg>
                  <div className="flex w-full items-center justify-between">
                    <span className="font-['Inter'] text-[11px] font-[400] leading-[12px] text-[#6b7078] tabular-nums">
                      1 mai
                    </span>
                    <span className="font-['Inter'] text-[11px] font-[400] leading-[12px] text-[#6b7078] tabular-nums">
                      8
                    </span>
                    <span className="font-['Inter'] text-[11px] font-[400] leading-[12px] text-[#6b7078] tabular-nums">
                      15
                    </span>
                    <span className="font-['Inter'] text-[11px] font-[400] leading-[12px] text-[#6b7078] tabular-nums">
                      22
                    </span>
                    <span className="font-['Inter'] text-[11px] font-[400] leading-[12px] text-[#6b7078] tabular-nums">
                      31 mai
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex w-[360px] flex-none flex-col items-start gap-4 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-5 py-4 mobile:w-full mobile:flex-none">
              <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                Por forma de pagamento
              </span>
              <div className="flex w-full flex-col items-start gap-1.5">
                <div className="flex w-full justify-between items-baseline">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Pix
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 21.740,00 · 45%
                  </span>
                </div>
                <div className="flex h-1 w-full flex-none items-start rounded-full bg-[#f4f5f7] shrink">
                  <div className="flex h-1 items-start rounded-full bg-[#15171a] w-[45%] flex-none" />
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <div className="flex w-full justify-between items-baseline">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Cartão de crédito
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 14.490,00 · 30%
                  </span>
                </div>
                <div className="flex h-1 w-full flex-none items-start rounded-full bg-[#f4f5f7] shrink">
                  <div className="flex h-1 items-start rounded-full bg-[#15171a] w-[30%] flex-none" />
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <div className="flex w-full justify-between items-baseline">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Cartão de débito
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 8.210,00 · 17%
                  </span>
                </div>
                <div className="flex h-1 w-full flex-none items-start rounded-full bg-[#f4f5f7] shrink">
                  <div className="flex h-1 items-start rounded-full bg-[#15171a] w-[17%] flex-none" />
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <div className="flex w-full justify-between items-baseline">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Dinheiro
                  </span>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] tabular-nums">
                    R$ 3.880,00 · 8%
                  </span>
                </div>
                <div className="flex h-1 w-full flex-none items-start rounded-full bg-[#f4f5f7] shrink">
                  <div className="flex h-1 items-start rounded-full bg-[#15171a] w-[8%] flex-none" />
                </div>
              </div>
              <div className="flex w-full justify-between border-t border-solid border-[#e3e5e9] pt-3 items-baseline">
                <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
                  A receber de cartões
                </span>
                <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] tabular-nums">
                  R$ 6.320,00
                </span>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col items-start rounded-[8px] border border-solid border-[#e3e5e9] bg-white">
            <div className="flex w-full flex-wrap items-center justify-between px-5 py-4 gap-3">
              <span className="font-['Inter'] text-[15px] font-[600] leading-[20px] text-[#15171a]">
                Movimentações
              </span>
              <div className="flex h-8 items-center gap-0.5 rounded-[6px] bg-[#f4f5f7] px-0.5 py-0.5">
                <div className="flex h-7 items-center rounded-[5px] bg-white px-3 shadow-sm">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Todas
                  </span>
                </div>
                <div className="flex h-7 items-center rounded-[5px] px-3">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#6b7078]">
                    Entradas
                  </span>
                </div>
                <div className="flex h-7 items-center rounded-[5px] px-3">
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#6b7078]">
                    Saídas
                  </span>
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col items-start overflow-x-auto">
              <div className="flex w-full min-w-[820px] flex-col items-start">
                <div className="flex w-full items-center gap-4 border-y border-solid border-[#e3e5e9] bg-[#f4f5f7] px-5 py-2">
                  <span className="w-20 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#6b7078]">
                    Data
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#6b7078]">
                    Descrição
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#6b7078]">
                    Categoria
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#6b7078]">
                    Pagamento
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[11px] font-[500] leading-[16px] text-[#6b7078] text-right">
                    Valor
                  </span>
                </div>
                <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f4f5f7]">
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    14/05
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Marta Lins · Coloração raiz
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Serviço
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Pix
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 280,00
                  </span>
                </div>
                <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f4f5f7]">
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    14/05
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Ana Ferreira · Corte + escova
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Serviço
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Cartão de crédito
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 150,00
                  </span>
                </div>
                <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f4f5f7]">
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    14/05
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Fornecedor L&#39;Oréal · Tintas e oxidantes
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Produtos
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Boleto
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#b3302f] text-right tabular-nums">
                    −R$ 1.640,00
                  </span>
                </div>
                <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f4f5f7]">
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    13/05
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Beatriz Nunes · Mechas + tonalização
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Serviço
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Pix
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 420,00
                  </span>
                </div>
                <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f4f5f7]">
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    13/05
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Shampoo Kérastase · venda balcão
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Revenda
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Cartão de débito
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 189,00
                  </span>
                </div>
                <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f4f5f7]">
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    12/05
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Comissão Camila Rocha · 1ª quinzena
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Comissões
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Pix
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#b3302f] text-right tabular-nums">
                    −R$ 2.310,00
                  </span>
                </div>
                <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f4f5f7]">
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    12/05
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Luciana Prado · Hidratação
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Serviço
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Dinheiro
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 95,00
                  </span>
                </div>
                <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f4f5f7]">
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    10/05
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Aluguel do salão
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Aluguel
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Transferência
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#b3302f] text-right tabular-nums">
                    −R$ 4.800,00
                  </span>
                </div>
                <div className="flex w-full items-center gap-4 border-b border-solid border-[#e3e5e9] px-5 py-3 hover:bg-[#f4f5f7]">
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    09/05
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Fernanda Costa · Escova progressiva
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Serviço
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Cartão de crédito
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a] text-right tabular-nums">
                    R$ 380,00
                  </span>
                </div>
                <div className="flex w-full items-center gap-4 px-5 py-3 hover:bg-[#f4f5f7]">
                  <span className="w-20 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                    08/05
                  </span>
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                    Conta de energia
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Contas fixas
                  </span>
                  <span className="w-36 flex-none font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
                    Débito automático
                  </span>
                  <span className="w-28 flex-none font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#b3302f] text-right tabular-nums">
                    −R$ 612,40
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

export default Financeiro;
