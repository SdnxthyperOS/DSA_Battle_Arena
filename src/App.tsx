import React, { useState } from 'react';
import { useArenaStore } from './hooks/useArenaStore';
import { Sidebar, TabId } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { MobileNav } from './components/layout/MobileNav';
import { DashboardView } from './components/dashboard/DashboardView';
import { LeaderboardView } from './components/leaderboard/LeaderboardView';
import { StriverRoadmapView } from './components/striver/StriverRoadmapView';
import { ProblemsView } from './components/problems/ProblemsView';
import { PlayerProfileView } from './components/player/PlayerProfileView';
import { PvPArenaView } from './components/player/PvPArenaView';
import { ActivityView } from './components/activity/ActivityView';
import { AchievementsView } from './components/achievements/AchievementsView';
import { SettingsView } from './components/settings/SettingsView';
import { LogSolveModal } from './components/problems/LogSolveModal';
import { AuthModal } from './components/auth/AuthModal';

export const App: React.FC = () => {
  const {
    players,
    activePlayer,
    setActivePlayerId,
    problems,
    solves,
    striverTopics,
    striverProblems,
    striverTotalCount,
    weeklyHistory,
    activities,
    settings,
    currentWeek,
    overallLeaderboard,
    weeklyLeaderboard,
    logSolve,
    toggleRoadmapStatus,
    updateSettings,
    updatePlayerAvatar,
    uploadPlayerAvatar,
    updatePlayerProfile,
    isLoading,
    isSupabaseConnected,
    currentUser,
    isAuthenticated,
    signIn,
    signUp,
    signOut,
    claimPlayer,
    resetPassword,
    resetDemoData,
    exportDataJSON,
    importDataJSON,
  } = useArenaStore();

  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [logModalOpen, setLogModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [selectedLogProblemId, setSelectedLogProblemId] = useState<string | undefined>();
  const [profileViewPlayerId, setProfileViewPlayerId] = useState<string>(activePlayer.id);

  const handleOpenLogModal = (problemId?: string) => {
    setSelectedLogProblemId(problemId);
    setLogModalOpen(true);
  };

  const handleSelectPlayerForProfile = (playerId: string) => {
    setProfileViewPlayerId(playerId);
    setActiveTab('players');
  };

  const selectedProfilePlayer =
    players.find((p) => p.id === profileViewPlayerId) || activePlayer;

  return (
    <div className="min-h-screen bg-[#080B11] text-slate-100 flex flex-col lg:flex-row bg-grid-pattern selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 1. Desktop Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        activePlayer={activePlayer}
        onOpenLogModal={() => handleOpenLogModal()}
      />

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen pb-20 lg:pb-8">
        {/* Sticky Header */}
        <Header
          players={players}
          activePlayer={activePlayer}
          onSelectPlayer={(id) => {
            setActivePlayerId(id);
            setProfileViewPlayerId(id);
          }}
          onOpenLogModal={() => handleOpenLogModal()}
          currentWeek={currentWeek}
          weekStartDay={settings.weekStartDay}
          isSupabaseConnected={isSupabaseConnected}
          isLoading={isLoading}
          currentUser={currentUser}
          onOpenAuthModal={() => setAuthModalOpen(true)}
          onSignOut={signOut}
        />

        {/* Dynamic Main Body Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in">
          {activeTab === 'dashboard' && (
            <DashboardView
              players={players}
              activePlayer={activePlayer}
              problems={problems}
              solves={solves}
              striverTopics={striverTopics}
              striverProblems={striverProblems}
              striverTotalCount={striverTotalCount}
              weeklyLeaderboard={weeklyLeaderboard}
              activities={activities}
              currentWeek={currentWeek}
              weekStartDay={settings.weekStartDay}
              onOpenLogModal={handleOpenLogModal}
              onNavigateToStriver={() => setActiveTab('striver')}
              onNavigateToLeaderboard={() => setActiveTab('leaderboard')}
              onNavigateToActivity={() => setActiveTab('activity')}
              onSelectPlayer={handleSelectPlayerForProfile}
            />
          )}

          {activeTab === 'leaderboard' && (
            <LeaderboardView
              weeklyLeaderboard={weeklyLeaderboard}
              overallLeaderboard={overallLeaderboard}
              weeklyHistory={weeklyHistory}
              players={players}
              currentWeekNumber={currentWeek.weekNumber}
              onSelectPlayer={handleSelectPlayerForProfile}
            />
          )}

          {activeTab === 'striver' && (
            <StriverRoadmapView
              striverTopics={striverTopics}
              striverProblems={striverProblems}
              problems={problems}
              players={players}
              solves={solves}
              activePlayer={activePlayer}
              onToggleStatus={toggleRoadmapStatus}
              onOpenLogModal={handleOpenLogModal}
            />
          )}

          {activeTab === 'problems' && (
            <ProblemsView
              problems={problems}
              players={players}
              solves={solves}
              striverTopics={striverTopics}
              onOpenLogModal={handleOpenLogModal}
            />
          )}

          {activeTab === 'players' && (
            <PlayerProfileView
              player={selectedProfilePlayer}
              players={players}
              problems={problems}
              solves={solves}
              striverProblems={striverProblems}
              settings={settings}
              currentUser={currentUser}
              onOpenLogModal={handleOpenLogModal}
              onSelectPlayer={handleSelectPlayerForProfile}
              onSaveAvatar={updatePlayerAvatar}
              onUploadPlayerAvatar={uploadPlayerAvatar}
              onSaveProfile={updatePlayerProfile}
            />
          )}

          {activeTab === 'pvp' && (
            <PvPArenaView
              players={players}
              problems={problems}
              solves={solves}
              striverProblems={striverProblems}
              settings={settings}
            />
          )}

          {activeTab === 'activity' && (
            <ActivityView activities={activities} players={players} />
          )}

          {activeTab === 'achievements' && (
            <AchievementsView
              players={players}
              activePlayer={activePlayer}
              problems={problems}
              solves={solves}
              striverProblems={striverProblems}
              settings={settings}
              onSelectPlayer={setProfileViewPlayerId}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              settings={settings}
              players={players}
              currentUser={currentUser}
              onUpdateSettings={updateSettings}
              onUpdatePlayerAvatar={updatePlayerAvatar}
              onUploadPlayerAvatar={uploadPlayerAvatar}
              onUpdatePlayerProfile={updatePlayerProfile}
              onResetDemoData={resetDemoData}
              onExportJSON={exportDataJSON}
              onImportJSON={importDataJSON}
            />
          )}
        </main>
      </div>

      {/* 3. Mobile Floating Navigation */}
      <MobileNav activeTab={activeTab} onSelectTab={setActiveTab} />

      {/* 4. Global Log Solve Modal */}
      <LogSolveModal
        isOpen={logModalOpen}
        onClose={() => setLogModalOpen(false)}
        players={players}
        problems={problems}
        solves={solves}
        activePlayer={activePlayer}
        settings={settings}
        preselectedProblemId={selectedLogProblemId}
        onLogSolve={logSolve}
      />

      {/* 5. Supabase Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        players={players}
        currentUser={currentUser}
        onSignIn={signIn}
        onSignUp={signUp}
        onClaimPlayer={claimPlayer}
        onResetPassword={resetPassword}
        initialPlayerId={activePlayer.id}
      />
    </div>
  );
};

export default App;
