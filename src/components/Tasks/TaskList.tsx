import React from 'react';
import { CheckCircle2, ExternalLink, Link2 } from 'lucide-react';
import { useAppState, Task } from '../../context/AppState';

const TaskItem: React.FC<{ task: Task }> = ({ task }) => {
  const { openTaskLink, verifyTask, completeTask } = useAppState();

  const statusColor: Record<Task['status'], string> = {
    pending: 'text-slate-300',
    opened: 'text-blue-300',
    verified: 'text-emerald-300',
    completed: 'text-yellow-300',
  };

  return (
    <div className="flex items-center justify-between p-4 bg-slate-900/60 border border-slate-700 rounded-xl">
      <div className="flex items-center gap-3">
        <CheckCircle2 className={task.status === 'completed' ? 'text-yellow-300' : 'text-slate-500'} />
        <div>
          <p className="font-medium">{task.title}</p>
          <p className={`text-xs ${statusColor[task.status]}`}>{task.status.toUpperCase()}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {task.href && (
          <a
            href={task.href}
            target="_blank"
            rel="noreferrer"
            onClick={() => openTaskLink(task.id)}
            className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200 text-sm"
          >
            <ExternalLink size={14} /> Open
          </a>
        )}
        {task.status === 'opened' && (
          <button onClick={() => verifyTask(task.id)} className="text-xs px-2 py-1 rounded bg-blue-500 text-white hover:bg-blue-400">
            Verify
          </button>
        )}
        {task.status === 'verified' && (
          <button onClick={() => completeTask(task.id)} className="text-xs px-2 py-1 rounded bg-emerald-500 text-white hover:bg-emerald-400">
            Claim +{task.reward}
          </button>
        )}
        {task.status === 'completed' && (
          <span className="text-xs text-yellow-300">+{task.reward} KW</span>
        )}
        {!task.href && task.status === 'pending' && (
          <span className="text-xs text-slate-400 inline-flex items-center gap-1"><Link2 size={12} /> Connect in app</span>
        )}
      </div>
    </div>
  );
};

const TaskList: React.FC = () => {
  const { state } = useAppState();
  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Airdrop Tasks</h3>
        <p className="text-sm text-slate-300">50 KW each</p>
      </div>
      <div className="space-y-3">
        {state.tasks.map(t => (
          <TaskItem key={t.id} task={t} />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
