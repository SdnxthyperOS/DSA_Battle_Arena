import React from 'react';
import { Modal } from '../ui/Modal';
import { ShieldCheck, HelpCircle } from 'lucide-react';

interface TieBreakModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TieBreakModal: React.FC<TieBreakModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-cyan-400">
          <ShieldCheck className="w-5 h-5" />
          <span>Deterministic Tie-Breaking Rules</span>
        </div>
      }
    >
      <div className="space-y-4 text-xs sm:text-sm text-slate-300">
        <p className="leading-relaxed">
          In <strong>DSA BATTLE ARENA</strong>, rankings are never assigned randomly or arbitrarily. If two or more players have matching scores, ties are resolved deterministically using this exact priority chain:
        </p>

        <div className="space-y-2.5 my-4">
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
            <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 font-mono font-bold flex items-center justify-center text-xs flex-shrink-0">
              1
            </span>
            <div>
              <div className="font-bold text-white">Total Weekly / Overall Points</div>
              <div className="text-xs text-slate-400">Primary ranking criteria based on difficulty weights (Easy: 1, Med: 3, Hard: 5).</div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
            <span className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-400 font-mono font-bold flex items-center justify-center text-xs flex-shrink-0">
              2
            </span>
            <div>
              <div className="font-bold text-white">Hard Problems Solved (5 PTS each)</div>
              <div className="text-xs text-slate-400">Rewards players who tackled tougher, high-cognitive-load algorithmic problems.</div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
            <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 font-mono font-bold flex items-center justify-center text-xs flex-shrink-0">
              3
            </span>
            <div>
              <div className="font-bold text-white">Medium Problems Solved (3 PTS each)</div>
              <div className="text-xs text-slate-400">If Hard counts are tied, the player with more Medium solves wins.</div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
            <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono font-bold flex items-center justify-center text-xs flex-shrink-0">
              4
            </span>
            <div>
              <div className="font-bold text-white">Total Problems Solved Count</div>
              <div className="text-xs text-slate-400">If difficulty distributions are identical, higher volume of solves breaks the tie.</div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
            <span className="w-6 h-6 rounded-lg bg-slate-800 text-slate-400 font-mono font-bold flex items-center justify-center text-xs flex-shrink-0">
              5
            </span>
            <div>
              <div className="font-bold text-white">Shared Rank</div>
              <div className="text-xs text-slate-400">If all metrics match precisely, players share the exact rank.</div>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs text-cyan-300">
          💡 Duplicate solves for the same problem by the same player strictly yield 0 extra points and do not inflate tie-break statistics.
        </div>
      </div>
    </Modal>
  );
};
