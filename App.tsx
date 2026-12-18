import React, { useState } from "react";
import { DrawerLayout } from "./ui/layouts/DrawerLayout";
import { NavContext, PageKey } from "./Sidebar";
import SiteAgende from "./pages/SiteAgende";
import CriarConta from "./pages/CriarConta";
import ConfiguracaoInicial from "./pages/ConfiguracaoInicial";
import Agenda from "./pages/Agenda";
import AgendaPrimeiroAcesso from "./pages/AgendaPrimeiroAcesso";
import Clientes from "./pages/Clientes";
import Servicos from "./pages/Servicos";
import Profissionais from "./pages/Profissionais";
import Financeiro from "./pages/Financeiro";
import PlanoEPagamento from "./pages/PlanoEPagamento";
import NovoAgendamento from "./pages/NovoAgendamento";

type Screen = "site" | "criar-conta" | "setup" | "app";

function App() {
  const [screen, setScreen] = useState<Screen>("site");
  const [setupFrom, setSetupFrom] = useState<Screen>("criar-conta");
  const [page, setPage] = useState<PageKey>("agenda");
  const [firstAccess, setFirstAccess] = useState(false);
  const [newOpen, setNewOpen] = useState(false);

  const enterApp = (isFirstAccess: boolean) => {
    setFirstAccess(isFirstAccess);
    setPage("agenda");
    setScreen("app");
  };

  const openSetup = (from: Screen) => {
    setSetupFrom(from);
    setScreen("setup");
  };

  const openNew = () => setNewOpen(true);

  return (
    <NavContext.Provider value={setPage}>
      <div className="h-screen w-screen overflow-auto">
        {screen === "site" && (
          <SiteAgende
            onSignUp={() => setScreen("criar-conta")}
            onLogin={() => enterApp(false)}
          />
        )}
        {screen === "criar-conta" && (
          <CriarConta
            onCreate={() => openSetup("criar-conta")}
            onLogin={() => enterApp(false)}
          />
        )}
        {screen === "setup" && (
          <ConfiguracaoInicial
            onFinish={() => enterApp(true)}
            onBack={() => setScreen(setupFrom)}
          />
        )}
        {screen === "app" && (
          <>
            {page === "agenda" &&
              (firstAccess ? (
                <AgendaPrimeiroAcesso
                  onNewAppointment={openNew}
                  onSetup={() => openSetup("app")}
                />
              ) : (
                <Agenda onNewAppointment={openNew} />
              ))}
            {page === "clientes" && <Clientes />}
            {page === "servicos" && <Servicos />}
            {page === "profissionais" && <Profissionais />}
            {page === "financeiro" && <Financeiro />}
            {page === "configuracoes" && <PlanoEPagamento />}
          </>
        )}
      </div>
      <DrawerLayout open={newOpen} onOpenChange={setNewOpen}>
        <NovoAgendamento
          onClose={() => setNewOpen(false)}
          onSchedule={() => {
            setNewOpen(false);
            setFirstAccess(false);
          }}
        />
      </DrawerLayout>
    </NavContext.Provider>
  );
}

export default App;
