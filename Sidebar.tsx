import React, { createContext, useContext } from "react";
import {
  FeatherCalendar,
  FeatherScissors,
  FeatherSettings,
  FeatherUserCheck,
  FeatherUsers,
  FeatherWallet,
} from "@subframe/core";

export type PageKey =
  | "agenda"
  | "clientes"
  | "servicos"
  | "profissionais"
  | "financeiro"
  | "configuracoes";

export const NavContext = createContext<(page: PageKey) => void>(() => {});

const items: { key: PageKey; label: string; icon: React.ElementType }[] = [
  { key: "agenda", label: "Agenda", icon: FeatherCalendar },
  { key: "clientes", label: "Clientes", icon: FeatherUsers },
  { key: "servicos", label: "Serviços", icon: FeatherScissors },
  { key: "profissionais", label: "Profissionais", icon: FeatherUserCheck },
  { key: "financeiro", label: "Financeiro", icon: FeatherWallet },
  { key: "configuracoes", label: "Configurações", icon: FeatherSettings },
];

export function Sidebar({ active }: { active: PageKey }) {
  const navigate = useContext(NavContext);
  return (
    <aside className="flex w-60 flex-none flex-col items-start justify-between self-stretch border-r border-solid border-[#e3e5e9] bg-white px-4 py-5 mobile:hidden">
      <div className="flex w-full flex-col items-start gap-6">
        <span className="font-['Inter'] text-[17px] font-[600] leading-[24px] tracking-[-0.01em] text-[#15171a] px-2">
          Studio Lumière
        </span>
        <nav className="flex w-full flex-col items-start gap-1">
          {items.map(({ key, label, icon: Icon }) => {
            const isActive = key === active;
            return (
              <div
                key={key}
                onClick={() => navigate(key)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-[6px] px-3 py-2 ${
                  isActive ? "bg-[#15171a]" : "hover:bg-[#F4F5F7]"
                }`}
              >
                <Icon
                  className={`font-['Figtree'] text-[16px] font-[400] leading-[24px] ${
                    isActive ? "text-white" : "text-[#6b7078]"
                  }`}
                />
                <span
                  className={`font-['Inter'] text-[14px] font-[500] leading-[20px] ${
                    isActive ? "text-white" : "text-[#15171a]"
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </nav>
      </div>
      <div className="flex w-full items-center gap-3 rounded-[6px] border border-solid border-[#e3e5e9] px-3 py-2">
        <img
          className="h-8 w-8 flex-none rounded-full object-cover"
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop"
        />
        <div className="flex grow shrink-0 basis-0 flex-col items-start">
          <span className="font-['Inter'] text-[13px] font-[600] leading-[18px] text-[#15171a]">
            Lúcia Mendes
          </span>
          <span className="font-['Inter'] text-[12px] font-[400] leading-[16px] text-[#6b7078]">
            Proprietária
          </span>
        </div>
      </div>
    </aside>
  );
}
