import { FeatherCalendar } from "@subframe/core";
import { FeatherCheck } from "@subframe/core";
import { FeatherMessageCircle } from "@subframe/core";
import { FeatherPercent } from "@subframe/core";
import { FeatherPlus } from "@subframe/core";
import { FeatherSmartphone } from "@subframe/core";
import { FeatherUsers } from "@subframe/core";
import { FeatherWallet } from "@subframe/core";

function SiteAgende({
  onSignUp,
  onLogin,
}: {
  onSignUp: () => void;
  onLogin: () => void;
}) {
  return (
    <div className="flex min-h-full w-full flex-col items-start bg-white">
      <header className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] bg-white px-16 py-4 mobile:px-5">
        <span className="font-['Inter'] text-[20px] font-[700] leading-[28px] tracking-[-0.02em] text-[#15171a]">
          Agendê
        </span>
        <div className="flex items-center gap-8 mobile:hidden">
          <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
            Recursos
          </span>
          <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
            Planos
          </span>
          <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
            Dúvidas
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span onClick={onLogin} className="cursor-pointer font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
            Entrar
          </span>
          <div onClick={onSignUp} className="cursor-pointer flex h-9 items-center rounded-[6px] bg-[#15171a] px-4">
            <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-white">
              Testar grátis
            </span>
          </div>
        </div>
      </header>
      <section className="flex w-full flex-col items-center gap-14 bg-[#f4f5f7] px-16 pt-20 mobile:gap-10 mobile:px-5 mobile:pt-12">
        <div className="flex max-w-[760px] flex-col items-center gap-5">
          <h1 className="font-['Inter'] text-[56px] font-[600] leading-[62px] tracking-[-0.03em] text-[#15171a] text-center mobile:text-[36px] mobile:leading-[42px]">
            A agenda do seu salão organizada, e menos cadeira vazia
          </h1>
          <p className="max-w-[600px] font-['Inter'] text-[18px] font-[400] leading-[28px] text-[#6b7078] text-center mobile:text-[16px] mobile:leading-[24px] mobile:tracking-normal">
            O Agendê junta agenda por profissional, ficha das clientes,
            comissões e caixa num lugar só. A cliente recebe a confirmação no
            WhatsApp na véspera e você para de perder horário com falta.
          </p>
          <div className="flex flex-col items-center gap-2 pt-2">
            <div onClick={onSignUp} className="cursor-pointer flex h-11 flex-none items-center rounded-[6px] bg-[#15171a] px-5 shrink">
              <span className="font-['Inter'] text-[15px] font-[500] leading-[20px] text-white">
                Testar 14 dias grátis
              </span>
            </div>
            <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
              Sem cartão de crédito
            </span>
          </div>
        </div>
        <div className="flex w-full max-w-[1120px] flex-col items-start overflow-hidden rounded-t-xl border-x border-t border-solid border-[#e3e5e9] bg-white shadow-lg">
          <div className="flex w-full items-center justify-between border-b border-solid border-[#e3e5e9] px-6 py-4 mobile:px-4">
            <div className="flex gap-3 items-baseline">
              <span className="font-['Inter'] text-[18px] font-[600] leading-[24px] text-[#15171a]">
                Agenda do dia
              </span>
              <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] mobile:hidden">
                Terça, 14 de maio
              </span>
            </div>
            <div className="flex h-8 items-center gap-2 rounded-[6px] bg-[#15171a] px-3">
              <FeatherPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-white" />
              <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-white">
                Novo agendamento
              </span>
            </div>
          </div>
          <div className="flex w-full items-center border-b border-solid border-[#e3e5e9] pl-16">
            <div className="flex grow shrink-0 basis-0 items-start border-l border-solid border-[#e3e5e9] px-3 py-2.5">
              <span className="self-stretch font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Camila
              </span>
            </div>
            <div className="flex grow shrink-0 basis-0 items-start border-l border-solid border-[#e3e5e9] px-3 py-2.5">
              <span className="self-stretch font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Juliana
              </span>
            </div>
            <div className="flex grow shrink-0 basis-0 items-start border-l border-solid border-[#e3e5e9] px-3 py-2.5 mobile:hidden">
              <span className="self-stretch font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Renata
              </span>
            </div>
            <div className="flex grow shrink-0 basis-0 items-start border-l border-solid border-[#e3e5e9] px-3 py-2.5 mobile:hidden">
              <span className="self-stretch font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                Bianca
              </span>
            </div>
          </div>
          <div className="flex h-[300px] w-full flex-none items-start relative shrink">
            <div className="flex w-16 flex-none flex-col items-start self-stretch">
              <div className="flex h-[60px] w-full flex-none items-start justify-end px-2 pt-1">
                <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078] tabular-nums">
                  09:00
                </span>
              </div>
              <div className="flex h-[60px] w-full flex-none items-start justify-end px-2 pt-1">
                <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078] tabular-nums">
                  10:00
                </span>
              </div>
              <div className="flex h-[60px] w-full flex-none items-start justify-end px-2 pt-1">
                <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078] tabular-nums">
                  11:00
                </span>
              </div>
              <div className="flex h-[60px] w-full flex-none items-start justify-end px-2 pt-1">
                <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078] tabular-nums">
                  12:00
                </span>
              </div>
              <div className="flex h-[60px] w-full flex-none items-start justify-end px-2 pt-1">
                <span className="font-['Inter'] text-[11px] font-[400] leading-[14px] text-[#6b7078] tabular-nums">
                  13:00
                </span>
              </div>
            </div>
            <div className="flex h-px items-start bg-[#e3e5e9] absolute left-16 right-0 top-[60px]" />
            <div className="flex h-px items-start bg-[#e3e5e9] absolute left-16 right-0 top-[120px]" />
            <div className="flex h-px items-start bg-[#e3e5e9] absolute left-16 right-0 top-[180px]" />
            <div className="flex h-px items-start bg-[#e3e5e9] absolute left-16 right-0 top-[240px]" />
            <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start self-stretch border-l border-solid border-[#e3e5e9] px-1.5 py-0.5 relative">
              <div className="flex h-[58px] w-full flex-none flex-col items-start gap-0.5 rounded-[6px] bg-white px-2.5 py-1.5 border border-l-[3px] border-solid border-[#e3e5e9] border-l-[#2f8f5b] mb-[2px]">
                <span className="w-full whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                  Ana Ferreira
                </span>
                <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                  Corte + escova · 09:00
                </span>
              </div>
              <div className="flex h-[118px] w-full flex-none flex-col items-start gap-0.5 rounded-[6px] bg-white px-2.5 py-1.5 shadow-md border border-l-[3px] border-solid border-[#15171a] border-l-[#15171a]">
                <span className="w-full whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                  Marta Lins
                </span>
                <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                  Coloração raiz · 10:00–12:00
                </span>
              </div>
            </div>
            <div className="flex min-w-[0px] grow shrink-0 basis-0 flex-col items-start self-stretch border-l border-solid border-[#e3e5e9] px-1.5 pt-[31px] relative">
              <div className="flex h-[58px] w-full flex-none flex-col items-start gap-0.5 rounded-[6px] bg-white px-2.5 py-1.5 border border-l-[3px] border-solid border-[#e3e5e9] border-l-[#2f8f5b]">
                <span className="w-full whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                  Beatriz Nunes
                </span>
                <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                  Escova · 09:30
                </span>
              </div>
              <div className="flex h-[30px] w-full flex-none items-start" />
              <div className="flex h-[88px] w-full flex-none flex-col items-start gap-0.5 rounded-[6px] bg-white px-2.5 py-1.5 border border-l-[3px] border-solid border-[#e3e5e9] border-l-[#15171a]">
                <span className="w-full whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                  Carla Mendes
                </span>
                <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                  Mechas · 11:00–12:30
                </span>
              </div>
            </div>
            <div className="flex grow shrink-0 basis-0 flex-col items-start self-stretch border-l border-solid border-[#e3e5e9] px-1.5 pt-px relative mobile:hidden">
              <div className="flex h-11 w-full flex-none flex-col items-start rounded-[6px] bg-white px-2.5 py-1 border border-l-[3px] border-solid border-[#e3e5e9] border-l-[#2f8f5b]">
                <span className="w-full whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                  Sofia Ramos
                </span>
                <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                  Corte · 09:00
                </span>
              </div>
              <div className="flex h-[76px] w-full flex-none items-start" />
              <div className="flex h-[58px] w-full flex-none flex-col items-start gap-0.5 rounded-[6px] bg-white px-2.5 py-1.5 border border-l-[3px] border-solid border-[#e3e5e9] border-l-[#9aa0a8]">
                <span className="w-full whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                  Paula Dias
                </span>
                <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                  Hidratação · pendente
                </span>
              </div>
            </div>
            <div className="flex grow shrink-0 basis-0 flex-col items-start self-stretch border-l border-solid border-[#e3e5e9] px-1.5 pt-[61px] relative mobile:hidden">
              <div className="flex h-[58px] w-full flex-none flex-col items-start gap-0.5 rounded-[6px] bg-white px-2.5 py-1.5 border border-l-[3px] border-solid border-[#e3e5e9] border-l-[#15171a]">
                <span className="w-full whitespace-nowrap font-['Inter'] text-[13px] font-[600] leading-[16px] text-[#15171a] truncate">
                  Lívia Castro
                </span>
                <span className="w-full whitespace-nowrap font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] truncate">
                  Escova · 10:00
                </span>
              </div>
              <div className="flex h-[62px] w-full flex-none items-start" />
              <div className="flex h-[58px] w-full flex-none items-center justify-center rounded-[6px] bg-[#f4f5f7]">
                <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
                  Almoço
                </span>
              </div>
            </div>
            <div className="flex items-center absolute left-0 right-0 top-[100px]">
              <div className="flex w-16 flex-none items-center justify-end pr-1">
                <span className="font-['Inter'] text-[10px] font-[600] leading-[14px] text-white bg-[#d93f3f] rounded-[3px] px-1 tabular-nums">
                  10:40
                </span>
              </div>
              <div className="flex h-0.5 grow shrink-0 basis-0 items-start bg-[#d93f3f]" />
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col items-center gap-12 border-t border-solid border-[#e3e5e9] bg-white px-16 py-24 mobile:px-5 mobile:py-14">
        <div className="flex max-w-[640px] flex-col items-center gap-3">
          <h2 className="font-['Inter'] text-[36px] font-[600] leading-[44px] tracking-[-0.02em] text-[#15171a] text-center mobile:text-[28px] mobile:leading-[34px]">
            Tudo o que o salão usa no dia a dia
          </h2>
          <p className="font-['Inter'] text-[16px] font-[400] leading-[26px] text-[#6b7078] text-center">
            Feito para a rotina de quem atende: recepção, cadeira e caixa.
          </p>
        </div>
        <div className="w-full max-w-[1120px] rounded-[8px] border border-solid border-[#e3e5e9] grid grid-cols-3 items-stretch mobile:grid-cols-1 mobile:items-stretch">
          <div className="flex flex-col items-start gap-3 border-r border-b border-solid border-[#e3e5e9] px-8 py-8 mobile:border-r-0">
            <FeatherCalendar className="font-['Figtree'] text-[22px] font-[400] leading-[22px] text-[#15171a]" />
            <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
              Agenda por profissional
            </span>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[22px] text-[#6b7078]">
              Veja o dia de cada profissional lado a lado e encaixe clientes nos
              horários livres sem conflito.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 border-r border-b border-solid border-[#e3e5e9] px-8 py-8 mobile:border-r-0">
            <FeatherMessageCircle className="font-['Figtree'] text-[22px] font-[400] leading-[22px] text-[#15171a]" />
            <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
              Confirmação por WhatsApp
            </span>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[22px] text-[#6b7078]">
              A cliente recebe um lembrete na véspera e confirma com um toque.
              Quem cancela libera o horário na hora.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 border-b border-solid border-[#e3e5e9] px-8 py-8">
            <FeatherUsers className="font-['Figtree'] text-[22px] font-[400] leading-[22px] text-[#15171a]" />
            <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
              Ficha da cliente com fórmula de cor
            </span>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[22px] text-[#6b7078]">
              Histórico de visitas, fórmula da última coloração, alergias e
              observações sempre à mão.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 border-r border-solid border-[#e3e5e9] px-8 py-8 mobile:border-r-0 mobile:border-b">
            <FeatherPercent className="font-['Figtree'] text-[22px] font-[400] leading-[22px] text-[#15171a]" />
            <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
              Comissões automáticas
            </span>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[22px] text-[#6b7078]">
              Defina a porcentagem por serviço e o Agendê calcula quanto pagar a
              cada profissional no fim do mês.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 border-r border-solid border-[#e3e5e9] px-8 py-8 mobile:border-r-0 mobile:border-b">
            <FeatherWallet className="font-['Figtree'] text-[22px] font-[400] leading-[22px] text-[#15171a]" />
            <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
              Caixa e formas de pagamento
            </span>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[22px] text-[#6b7078]">
              Registre Pix, cartão e dinheiro ao finalizar o atendimento e
              acompanhe entradas e despesas do mês.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3 px-8 py-8">
            <FeatherSmartphone className="font-['Figtree'] text-[22px] font-[400] leading-[22px] text-[#15171a]" />
            <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
              Funciona no celular
            </span>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[22px] text-[#6b7078]">
              Abra pelo navegador do celular, do tablet da recepção ou do
              computador, sem instalar nada.
            </span>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col items-center gap-12 bg-[#f4f5f7] px-16 py-24 mobile:px-5 mobile:py-14">
        <h2 className="font-['Inter'] text-[36px] font-[600] leading-[44px] tracking-[-0.02em] text-[#15171a] text-center mobile:text-[28px] mobile:leading-[34px]">
          Comece a usar hoje mesmo
        </h2>
        <div className="flex w-full max-w-[1120px] items-start gap-6 mobile:flex-col">
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-3 self-stretch rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-7 py-7">
            <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-solid border-[#15171a]">
              <span className="font-['Inter'] text-[14px] font-[600] leading-[20px] text-[#15171a] tabular-nums">
                1
              </span>
            </div>
            <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
              Crie a conta
            </span>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[22px] text-[#6b7078]">
              Informe o nome do salão, seu e-mail e o horário de funcionamento.
              Leva poucos minutos.
            </span>
          </div>
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-3 self-stretch rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-7 py-7">
            <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-solid border-[#15171a]">
              <span className="font-['Inter'] text-[14px] font-[600] leading-[20px] text-[#15171a] tabular-nums">
                2
              </span>
            </div>
            <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
              Cadastre serviços e equipe
            </span>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[22px] text-[#6b7078]">
              Adicione seus serviços com preço e duração, e as profissionais com
              os dias e horários de cada uma.
            </span>
          </div>
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-3 self-stretch rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-7 py-7">
            <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-solid border-[#15171a]">
              <span className="font-['Inter'] text-[14px] font-[600] leading-[20px] text-[#15171a] tabular-nums">
                3
              </span>
            </div>
            <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
              Comece a agendar
            </span>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[22px] text-[#6b7078]">
              Marque o primeiro horário e o Agendê cuida do lembrete no WhatsApp
              da cliente.
            </span>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col items-center gap-12 bg-white px-16 py-24 mobile:px-5 mobile:py-14">
        <div className="flex flex-col items-center gap-3">
          <h2 className="font-['Inter'] text-[36px] font-[600] leading-[44px] tracking-[-0.02em] text-[#15171a] text-center mobile:text-[28px] mobile:leading-[34px]">
            Planos simples, sem fidelidade
          </h2>
          <span className="font-['Inter'] text-[15px] font-[400] leading-[22px] text-[#6b7078] text-center">
            14 dias grátis em todos os planos · cancele quando quiser
          </span>
        </div>
        <div className="flex w-full max-w-[1120px] gap-6 items-stretch mobile:flex-col">
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-6 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-7 py-7">
            <div className="flex flex-col items-start gap-1">
              <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
                Solo
              </span>
              <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
                Para quem atende sozinha
              </span>
            </div>
            <div className="flex gap-1 items-baseline">
              <span className="font-['Inter'] text-[36px] font-[600] leading-[40px] tracking-[-0.02em] text-[#15171a] tabular-nums">
                R$ 49
              </span>
              <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
                /mês
              </span>
            </div>
            <div className="flex w-full flex-col items-start gap-2.5 border-t border-solid border-[#e3e5e9] pt-5 grow">
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  1 profissional
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Agenda e ficha de clientes
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Lembretes por WhatsApp
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Controle de caixa
                </span>
              </div>
            </div>
            <div onClick={onSignUp} className="cursor-pointer flex h-10 w-full flex-none items-center justify-center rounded-[6px] border border-solid border-[#15171a] bg-white">
              <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                Começar teste grátis
              </span>
            </div>
          </div>
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-6 rounded-[8px] border-2 border-solid border-[#15171a] bg-white px-7 py-7 shadow-md">
            <div className="flex w-full items-start justify-between gap-2">
              <div className="flex flex-col items-start gap-1">
                <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
                  Salão
                </span>
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
                  Para salões com equipe
                </span>
              </div>
              <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-white rounded-[4px] bg-[#15171a] px-2 py-1">
                Mais escolhido
              </span>
            </div>
            <div className="flex gap-1 items-baseline">
              <span className="font-['Inter'] text-[36px] font-[600] leading-[40px] tracking-[-0.02em] text-[#15171a] tabular-nums">
                R$ 99
              </span>
              <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
                /mês
              </span>
            </div>
            <div className="flex w-full flex-col items-start gap-2.5 border-t border-solid border-[#e3e5e9] pt-5 grow">
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Até 5 profissionais
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Tudo do plano Solo
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Comissões automáticas
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Acesso para a recepção
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Relatórios do mês
                </span>
              </div>
            </div>
            <div onClick={onSignUp} className="cursor-pointer flex h-10 w-full flex-none items-center justify-center rounded-[6px] bg-[#15171a]">
              <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-white">
                Começar teste grátis
              </span>
            </div>
          </div>
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-6 rounded-[8px] border border-solid border-[#e3e5e9] bg-white px-7 py-7">
            <div className="flex flex-col items-start gap-1">
              <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] text-[#15171a]">
                Rede
              </span>
              <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
                Para mais de uma unidade
              </span>
            </div>
            <div className="flex gap-1 items-baseline">
              <span className="font-['Inter'] text-[36px] font-[600] leading-[40px] tracking-[-0.02em] text-[#15171a] tabular-nums">
                R$ 199
              </span>
              <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#6b7078]">
                /mês
              </span>
            </div>
            <div className="flex w-full flex-col items-start gap-2.5 border-t border-solid border-[#e3e5e9] pt-5 grow">
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Profissionais ilimitados
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Várias unidades numa conta
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Tudo do plano Salão
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FeatherCheck className="font-['Figtree'] text-[16px] font-[400] leading-[16px] text-[#15171a]" />
                <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#15171a]">
                  Relatórios por unidade
                </span>
              </div>
            </div>
            <div onClick={onSignUp} className="cursor-pointer flex h-10 w-full flex-none items-center justify-center rounded-[6px] border border-solid border-[#15171a] bg-white">
              <span className="font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                Começar teste grátis
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full items-start justify-center gap-16 border-t border-solid border-[#e3e5e9] bg-white px-16 py-24 mobile:flex-col mobile:gap-8 mobile:px-5 mobile:py-14">
        <div className="flex w-80 flex-none flex-col items-start gap-3 mobile:w-full mobile:flex-none">
          <h2 className="font-['Inter'] text-[36px] font-[600] leading-[44px] tracking-[-0.02em] text-[#15171a] mobile:text-[28px] mobile:leading-[34px]">
            Dúvidas frequentes
          </h2>
          <span className="font-['Inter'] text-[15px] font-[400] leading-[22px] text-[#6b7078]">
            Não achou sua resposta? Fale com a gente pelo WhatsApp.
          </span>
        </div>
        <div className="flex max-w-[720px] grow shrink-0 basis-0 flex-col items-start border-t border-solid border-[#e3e5e9] mobile:max-w-none mobile:flex-none">
          <div className="flex w-full flex-col items-start gap-2 border-b border-solid border-[#e3e5e9] py-5">
            <span className="font-['Inter'] text-[16px] font-[600] leading-[24px] text-[#15171a]">
              Preciso instalar alguma coisa?
            </span>
            <span className="font-['Inter'] text-[15px] font-[400] leading-[24px] text-[#6b7078]">
              Não. O Agendê funciona no navegador. Basta entrar com seu e-mail e
              senha no computador, tablet ou celular.
            </span>
          </div>
          <div className="flex w-full flex-col items-start gap-2 border-b border-solid border-[#e3e5e9] py-5">
            <span className="font-['Inter'] text-[16px] font-[600] leading-[24px] text-[#15171a]">
              Funciona no celular?
            </span>
            <span className="font-['Inter'] text-[15px] font-[400] leading-[24px] text-[#6b7078]">
              Sim. A agenda, as clientes e o caixa se ajustam à tela do celular,
              então dá para consultar e marcar horários de qualquer lugar.
            </span>
          </div>
          <div className="flex w-full flex-col items-start gap-2 border-b border-solid border-[#e3e5e9] py-5">
            <span className="font-['Inter'] text-[16px] font-[600] leading-[24px] text-[#15171a]">
              Como funciona o lembrete no WhatsApp?
            </span>
            <span className="font-['Inter'] text-[15px] font-[400] leading-[24px] text-[#6b7078]">
              Na véspera do horário, a cliente recebe uma mensagem com dia, hora
              e serviço, e responde para confirmar ou cancelar. A agenda é
              atualizada sozinha.
            </span>
          </div>
          <div className="flex w-full flex-col items-start gap-2 border-b border-solid border-[#e3e5e9] py-5">
            <span className="font-['Inter'] text-[16px] font-[600] leading-[24px] text-[#15171a]">
              Posso cancelar quando quiser?
            </span>
            <span className="font-['Inter'] text-[15px] font-[400] leading-[24px] text-[#6b7078]">
              Pode. Não há fidelidade nem multa. Você cancela pela própria conta
              e não é cobrada no mês seguinte.
            </span>
          </div>
          <div className="flex w-full flex-col items-start gap-2 border-b border-solid border-[#e3e5e9] py-5">
            <span className="font-['Inter'] text-[16px] font-[600] leading-[24px] text-[#15171a]">
              Meus dados ficam seguros?
            </span>
            <span className="font-['Inter'] text-[15px] font-[400] leading-[24px] text-[#6b7078]">
              Sim. Os dados do seu salão ficam protegidos e só quem você
              autorizar tem acesso. Você pode exportar suas clientes a qualquer
              momento.
            </span>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col items-center gap-6 bg-[#15171a] px-16 py-20 mobile:px-5 mobile:py-14">
        <h2 className="max-w-[640px] font-['Inter'] text-[36px] font-[600] leading-[44px] tracking-[-0.02em] text-white text-center mobile:text-[28px] mobile:leading-[34px]">
          Teste o Agendê no seu salão por 14 dias
        </h2>
        <span className="font-['Inter'] text-[16px] font-[400] leading-[24px] text-[#c9ccd1] text-center">
          Sem cartão de crédito. Configure em poucos minutos.
        </span>
        <div onClick={onSignUp} className="cursor-pointer flex h-11 flex-none items-center rounded-[6px] bg-white px-5 shrink">
          <span className="font-['Inter'] text-[15px] font-[500] leading-[20px] text-[#15171a]">
            Criar minha conta grátis
          </span>
        </div>
      </section>
      <footer className="flex w-full items-center justify-between border-t border-solid border-[#2a2d32] bg-[#15171a] px-16 py-8 mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-4 mobile:px-5">
        <span className="font-['Inter'] text-[16px] font-[700] leading-[24px] text-white">
          Agendê
        </span>
        <div className="flex items-center gap-6 mobile:flex-wrap">
          <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#c9ccd1]">
            Termos de uso
          </span>
          <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#c9ccd1]">
            Privacidade
          </span>
          <span className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#c9ccd1]">
            Contato
          </span>
        </div>
        <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#9aa0a8]">
          © 2026 Agendê
        </span>
      </footer>
    </div>
  );
}

export default SiteAgende;
