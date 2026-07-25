import React from 'react';
import { ActionLog } from '../types/pet';
import { Scroll } from 'lucide-react';

interface LogDrawerProps {
  logs: ActionLog[];
}

export const LogDrawer: React.FC<LogDrawerProps> = ({ logs }) => {
  return (
    <div className="w-full max-w-md mx-auto my-2 p-3 bg-white/75 backdrop-blur-md rounded-2xl border border-white/80 shadow-xs">
      <div className="flex items-center space-x-1.5 mb-2 pb-1 border-b border-gray-100">
        <Scroll className="w-4 h-4 text-gray-500" />
        <h3 className="text-xs font-bold text-gray-600">お世話のきろく</h3>
      </div>
      <div className="max-h-24 overflow-y-auto space-y-1.5 text-xs text-gray-600 pr-1">
        {logs.length === 0 ? (
          <p className="text-[11px] text-gray-400 italic text-center py-2">ログはまだありません</p>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="flex items-start space-x-2">
              <span className="text-[10px] text-gray-400 font-mono mt-0.5">{log.timestamp}</span>
              <span
                className={`flex-1 text-[11px] font-medium leading-tight ${
                  log.type === 'level'
                    ? 'text-amber-700 font-bold'
                    : log.type === 'event'
                    ? 'text-sky-700 font-bold'
                    : log.type === 'shop'
                    ? 'text-purple-700'
                    : 'text-gray-700'
                }`}
              >
                {log.message}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
