import { useState } from 'react';
import { Nav } from './components/Nav';
import { RegistroSheet } from './components/RegistroSheet';
import { Bancos } from './screens/Bancos';
import { Bienvenida } from './screens/Bienvenida';
import { Categorias } from './screens/Categorias';
import { Inicio } from './screens/Inicio';
import { Movimientos } from './screens/Movimientos';
import { Onboarding } from './screens/Onboarding';
import { Presupuestos } from './screens/Presupuestos';
import { FinanceProvider, useFinance } from './state/FinanceContext';
import type { Screen } from './data/types';

function AppShell() {
  const { onboarded } = useFinance();
  const [screen, setScreen] = useState<Screen>('inicio');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [greeted, setGreeted] = useState(false);

  if (!onboarded) {
    return (
      <div className="app-shell">
        <div className="app-viewport">
          <Onboarding />
        </div>
      </div>
    );
  }

  if (!greeted) {
    return (
      <div className="app-shell">
        <div className="app-viewport">
          <Bienvenida onContinue={() => setGreeted(true)} />
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="app-viewport">
        {screen === 'inicio' && <Inicio navigate={setScreen} />}
        {screen === 'movs' && <Movimientos />}
        {screen === 'cats' && <Categorias />}
        {screen === 'bancos' && <Bancos />}
        {screen === 'presup' && <Presupuestos />}

        {!sheetOpen && <Nav current={screen} onNavigate={setScreen} onOpenSheet={() => setSheetOpen(true)} />}

        <RegistroSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          onSaved={() => {
            setSheetOpen(false);
            setScreen('movs');
          }}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <AppShell />
    </FinanceProvider>
  );
}
