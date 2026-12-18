import React, { useState } from "react";
import { FeatherCheck, FeatherPlus, FeatherX } from "@subframe/core";

const allServices = [
  { name: "Corte feminino", min: 45, price: 120 },
  { name: "Escova", min: 30, price: 60 },
  { name: "Hidratação", min: 40, price: 90 },
  { name: "Coloração", min: 90, price: 220 },
  { name: "Manicure", min: 40, price: 45 },
];
const professionals = ["Juliana Prado", "Camila Rocha", "Renata Alves", "Bianca Souza"];
const slots = ["12:15", "13:30", "16:00", "16:30", "17:00", "17:30"];

const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const fmtDuration = (m: number) =>
  m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}min` : ""}` : `${m} min`;

function addMinutes(time: string, m: number) {
  const [h, mm] = time.split(":").map(Number);
  const t = h * 60 + mm + m;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}

function NovoAgendamento({
  onClose,
  onSchedule,
}: {
  onClose: () => void;
  onSchedule: () => void;
}) {
  const [services, setServices] = useState(allServices.slice(0, 2));
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pro, setPro] = useState(professionals[0]);
  const [slot, setSlot] = useState<string | null>("16:00");
  const [notes, setNotes] = useState("");
  const [whatsapp, setWhatsapp] = useState(true);

  const totalMin = services.reduce((s, x) => s + x.min, 0);
  const total = services.reduce((s, x) => s + x.price, 0);
  const available = allServices.filter((s) => !services.some((x) => x.name === s.name));
  const canSubmit = services.length > 0 && slot !== null;

  return (
    <div className="flex h-full w-[480px] max-w-full flex-col items-start gap-2 bg-white">
      <div className="flex w-full items-start justify-between border-b border-solid border-[#e3e5e9] px-6 py-5">
        <div className="flex flex-col items-start gap-1">
          <span className="font-['Inter'] text-[18px] font-[600] leading-[24px] text-[#15171a]">
            Novo agendamento
          </span>
          <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078]">
            Terça, 14 de maio
          </span>
        </div>
        <div
          onClick={onClose}
          className="flex h-8 w-8 flex-none cursor-pointer items-center justify-center rounded-[6px] hover:bg-[#F4F5F7]"
        >
          <FeatherX className="font-['Figtree'] text-[16px] font-[400] leading-[24px] text-[#6b7078]" />
        </div>
      </div>
      <div className="flex w-full grow flex-col items-start gap-5 overflow-auto px-6 py-5">
        <div className="flex w-full flex-col items-start gap-1.5">
          <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
            Cliente
          </span>
          <div className="flex w-full items-center gap-3 rounded-[6px] border border-solid border-[#15171a] bg-white px-3 py-2">
            <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#f4f5f7]">
              <span className="font-['Inter'] text-[12px] font-[600] leading-[16px] text-[#15171a]">
                AF
              </span>
            </div>
            <div className="flex grow shrink-0 basis-0 flex-col items-start">
              <span className="font-['Inter'] text-[14px] font-[600] leading-[20px] text-[#15171a]">
                Ana Ferreira
              </span>
              <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
                (11) 99214-7783 · última visita há 32 dias
              </span>
            </div>
            <span className="cursor-pointer font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
              Trocar
            </span>
          </div>
        </div>
        <div className="flex w-full flex-col items-start gap-1.5">
          <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
            Serviços
          </span>
          <div className="flex w-full flex-col items-start rounded-[6px] border border-solid border-[#e3e5e9]">
            {services.map((s) => (
              <div
                key={s.name}
                className="flex w-full items-center gap-3 border-b border-solid border-[#e3e5e9] px-3 py-2.5"
              >
                <span className="grow shrink-0 basis-0 font-['Inter'] text-[14px] font-[500] leading-[20px] text-[#15171a]">
                  {s.name}
                </span>
                <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#6b7078] tabular-nums">
                  {s.min} min
                </span>
                <span className="w-20 flex-none font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a] text-right tabular-nums">
                  {brl(s.price)}
                </span>
                <FeatherX
                  onClick={() => setServices(services.filter((x) => x.name !== s.name))}
                  className="cursor-pointer font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#6b7078] hover:text-[#15171a]"
                />
              </div>
            ))}
            {pickerOpen &&
              available.map((s) => (
                <div
                  key={s.name}
                  onClick={() => {
                    setServices([...services, s]);
                    setPickerOpen(false);
                  }}
                  className="flex w-full cursor-pointer items-center gap-3 border-b border-solid border-[#e3e5e9] bg-[#fafafb] px-3 py-2 hover:bg-[#F4F5F7]"
                >
                  <span className="grow shrink-0 basis-0 font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
                    {s.name}
                  </span>
                  <span className="font-['Inter'] text-[12px] text-[#6b7078] tabular-nums">
                    {s.min} min · {brl(s.price)}
                  </span>
                </div>
              ))}
            {available.length > 0 && (
              <div
                onClick={() => setPickerOpen(!pickerOpen)}
                className="flex w-full cursor-pointer items-center gap-2 px-3 py-2.5 hover:bg-[#F4F5F7]"
              >
                {pickerOpen ? (
                  <FeatherX className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#15171a]" />
                ) : (
                  <FeatherPlus className="font-['Figtree'] text-[14px] font-[400] leading-[21px] text-[#15171a]" />
                )}
                <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
                  {pickerOpen ? "Fechar" : "Adicionar serviço"}
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="flex w-full flex-col items-start gap-1.5">
          <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
            Profissional
          </span>
          <div className="flex w-full flex-wrap items-center gap-2">
            {professionals.map((p) => (
              <div
                key={p}
                onClick={() => setPro(p)}
                className={`flex h-8 cursor-pointer items-center rounded-[6px] border border-solid px-3 ${
                  p === pro
                    ? "border-[#15171a] bg-[#15171a]"
                    : "border-[#e3e5e9] bg-white hover:bg-[#F4F5F7]"
                }`}
              >
                <span
                  className={`font-['Inter'] text-[13px] font-[500] leading-[18px] ${
                    p === pro ? "text-white" : "text-[#15171a]"
                  }`}
                >
                  {p}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-full flex-col items-start gap-1.5">
          <div className="flex w-full items-center justify-between">
            <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
              Horários livres de {pro.split(" ")[0]} · {fmtDuration(totalMin)}
            </span>
            <span className="cursor-pointer font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
              Outra data
            </span>
          </div>
          <div className="w-full gap-2 grid grid-cols-4 items-stretch">
            {slots.map((t) => (
              <div
                key={t}
                onClick={() => setSlot(t)}
                className={`flex h-9 cursor-pointer items-center justify-center rounded-[6px] border border-solid ${
                  t === slot
                    ? "border-[#15171a] bg-[#15171a]"
                    : "border-[#e3e5e9] hover:bg-[#F4F5F7]"
                }`}
              >
                <span
                  className={`font-['Inter'] text-[13px] font-[500] leading-[18px] tabular-nums ${
                    t === slot ? "text-white" : "text-[#15171a]"
                  }`}
                >
                  {t}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-full flex-col items-start gap-1.5">
          <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#6b7078]">
            Observações
          </span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ex.: quer manter o comprimento, só tirar as pontas"
            className="h-[72px] w-full flex-none resize-none rounded-[6px] border border-solid border-[#e3e5e9] px-3 py-2.5 font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#15171a] outline-none placeholder:text-[#6b7078] focus:border-[#15171a]"
          />
        </div>
        <div
          onClick={() => setWhatsapp(!whatsapp)}
          className="flex w-full cursor-pointer items-center gap-3 rounded-[6px] bg-[#f4f5f7] px-3 py-2.5"
        >
          <div
            className={`flex h-4 w-4 flex-none items-center justify-center rounded-[4px] ${
              whatsapp ? "bg-[#15171a]" : "border border-solid border-[#6b7078] bg-white"
            }`}
          >
            {whatsapp && (
              <FeatherCheck className="font-['Figtree'] text-[12px] font-[400] leading-[16px] text-white" />
            )}
          </div>
          <span className="font-['Inter'] text-[13px] font-[400] leading-[18px] text-[#15171a]">
            Enviar confirmação por WhatsApp na véspera
          </span>
        </div>
      </div>
      <div className="flex w-full items-center justify-between border-t border-solid border-[#e3e5e9] px-6 py-4">
        <div className="flex flex-col items-start">
          <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078] tabular-nums">
            {slot ? `${slot}–${addMinutes(slot, totalMin)}` : "Escolha um horário"} · {pro}
          </span>
          <span className="font-['Inter'] text-[18px] font-[600] leading-[24px] text-[#15171a] tabular-nums">
            {brl(total)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div
            onClick={onClose}
            className="flex h-8 cursor-pointer items-center rounded-[6px] border border-solid border-[#e3e5e9] bg-white px-3 hover:bg-[#F4F5F7]"
          >
            <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-[#15171a]">
              Cancelar
            </span>
          </div>
          <div
            onClick={canSubmit ? onSchedule : undefined}
            className={`flex h-8 items-center rounded-[6px] bg-[#15171a] px-3 ${
              canSubmit ? "cursor-pointer" : "cursor-not-allowed opacity-40"
            }`}
          >
            <span className="font-['Inter'] text-[13px] font-[500] leading-[18px] text-white">
              Agendar
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NovoAgendamento;
