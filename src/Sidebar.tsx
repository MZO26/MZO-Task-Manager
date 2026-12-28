import { BOARD_ICONS } from "@/icons";
import type { BoardId, BoardMeta } from "@/schemas/board-schema";
import type { BoardIconKey } from "@/schemas/icon-schema";

type SidebarProps = {
  boards: BoardMeta[];
  activeBoardId: BoardId | null;
  onSelectBoard: (boardId: BoardId) => void;
};

const BOARD_BUTTON_CLASS =
  "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted hover:bg-card hover:text-ink focus-visible:outline-2 focus-visible:outline-accent aria-[current=page]:bg-card aria-[current=page]:text-ink aria-[current=page]:ring-1 aria-[current=page]:ring-line";

function Sidebar({ boards, activeBoardId, onSelectBoard }: SidebarProps) {
  return (
    <aside className="flex shrink-0 flex-col border-b border-line bg-surface sm:border-r sm:border-b-0">
      <nav
        aria-label="Boards"
        className="flex gap-1 overflow-x-auto p-2 sm:h-full sm:flex-col sm:overflow-x-hidden sm:overflow-y-auto"
      >
        {boards.map((board) => {
          const Icon = BOARD_ICONS[board.icon];
          return (
            <button
              key={board.id}
              type="button"
              aria-label={board.title}
              aria-current={board.id === activeBoardId ? "page" : undefined}
              title={board.title}
              onClick={() => onSelectBoard(board.id)}
              className={BOARD_BUTTON_CLASS}
            >
              <Icon aria-hidden="true" className="size-5" />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export { BOARD_ICONS, Sidebar };
export type { BoardIconKey, SidebarProps };
