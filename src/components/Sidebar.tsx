import { BoardForm } from "@/components/BoardForm";
import { THEME_META } from "@/constants";
import type { Theme } from "@/schemas/app-state-schema";
import type { BoardId, BoardInput, BoardMeta } from "@/schemas/board-schema";
import type { BoardIconKey } from "@/schemas/icon-schema";
import { BOARD_ICONS } from "@/utils/icons";
import { Plus } from "lucide-react";
import { useState } from "react";

type SidebarProps = {
  boards: BoardMeta[];
  activeBoardId: BoardId | null;
  theme: Theme;
  onSelectBoard: (boardId: BoardId) => void;
  onAddBoard: (input: BoardInput) => void;
  onCycleTheme: () => void;
};

const BOARD_BUTTON_CLASS =
  "flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted hover:bg-card hover:text-ink focus-visible:outline-2 focus-visible:outline-accent sm:min-h-8 sm:w-full sm:justify-start sm:gap-2.5 sm:px-2.5";

const BOARD_BUTTON_BASE =
  "flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-accent sm:min-h-8 sm:w-full sm:justify-start sm:gap-2.5 sm:px-2.5";

function Sidebar({
  boards,
  theme,
  activeBoardId,
  onSelectBoard,
  onAddBoard,
  onCycleTheme,
}: SidebarProps) {
  const [isAdding, setIsAdding] = useState(false);
  const { icon: ThemeIcon, label: themeLabel } = THEME_META[theme];
  return (
    <aside className="sticky bottom-0 order-last flex shrink-0 flex-col border-t border-line bg-surface sm:static sm:order-first sm:w-54 sm:border-t-0 sm:border-r sm:pb-0">
      {isAdding && (
        <div className="border-b border-line p-3">
          <BoardForm
            mode="create"
            onSubmit={(input) => {
              onAddBoard(input);
              setIsAdding(false);
            }}
            onCancel={() => setIsAdding(false)}
          />
        </div>
      )}
      <div className="grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-1.5 p-1.5 sm:flex sm:flex-1 sm:flex-col sm:items-stretch sm:overflow-y-auto sm:p-3">
        <nav className="col-start-2 flex justify-around gap-1.5 overflow-x-auto sm:flex-none sm:flex-col sm:justify-start sm:overflow-x-visible">
          {boards.map((board) => {
            const Icon = BOARD_ICONS[board.icon];
            const isActive = board.id === activeBoardId;
            return (
              <button
                key={board.id}
                type="button"
                title={board.title}
                onClick={() => onSelectBoard(board.id)}
                className={`${BOARD_BUTTON_BASE} ${
                  isActive
                    ? "bg-card text-ink ring-1 ring-line"
                    : "text-muted hover:bg-card hover:text-ink"
                }`}
              >
                <Icon className="size-5 shrink-0" />
                <span className="hidden truncate text-sm sm:inline">{board.title}</span>
              </button>
            );
          })}
        </nav>
        {!isAdding && (
          <button
            type="button"
            title="Add board"
            onClick={() => setIsAdding(true)}
            className={BOARD_BUTTON_CLASS}
          >
            <Plus className="size-5 shrink-0" />
            <span className="hidden text-sm sm:inline">Add board</span>
          </button>
        )}

        <button
          type="button"
          title={`Theme: ${themeLabel}`}
          aria-label={`Switch theme (current: ${themeLabel})`}
          onClick={onCycleTheme}
          className={`${BOARD_BUTTON_CLASS} col-start-1 row-start-1 sm:mt-auto`}
        >
          <ThemeIcon className="size-5 shrink-0" />
          <span className="hidden text-sm sm:inline">{themeLabel}</span>
        </button>
      </div>
    </aside>
  );
}

export { BOARD_ICONS, Sidebar };
export type { BoardIconKey, SidebarProps };
