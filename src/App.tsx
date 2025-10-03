import React from 'react';
import Header from './components/Layout/Header';
import Page from './components/Layout/Page';
import MiningPanel from './components/Mining/MiningPanel';
import TaskList from './components/Tasks/TaskList';
import BoostStore from './components/Boosts/BoostStore';
import TonEarlyClaim from './components/EarlyClaim/TonEarlyClaim';
import { AppStateProvider } from './context/AppState';

function App() {
  return (
    <AppStateProvider>
      <div className="min-h-screen bg-slate-950">
        <Header />
        <Page>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <MiningPanel />
              <TaskList />
            </div>
            <div className="space-y-6">
              <BoostStore />
              <TonEarlyClaim />
            </div>
          </div>
        </Page>
      </div>
    </AppStateProvider>
  );
}

export default App;
