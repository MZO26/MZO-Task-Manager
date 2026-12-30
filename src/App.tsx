import type { AddColumnInput } from "@/components/AddColumnForm";
import { BoardView } from "@/components/BoardView";
import type { CardFormValues } from "@/components/CardForm";
import { Sidebar } from "@/components/Sidebar";
import { updateBoard } from "@/domain-actions/board-actions";
import { addCard, deleteCard, moveCard, updateCard } from "@/domain-actions/card-actions";
import { addColumn, deleteColumn, updateColumn } from "@/domain-actions/column-actions";
import type { Theme } from "@/schemas/app-state-schema";
import {
  type Board,
  type BoardId,
  type BoardInput,
  type CardId,
  type CardInput,
  type ColumnId,
} from "@/schemas/board-schema";
import {
  createBoardInDB,
  deleteBoardFromDB,
  getAppStateFromDB,
  getBoardFromDB,
  listBoardsFromDB,
  updateAppStateInDB,
  updateBoardInDB,
} from "@/storage/storage";
import type { Result } from "@/types";
import console from "console";
import { useLiveQuery } from "dexie-react-hooks";
import { useEffect } from "react";

function App() {
  const appStateResult = useLiveQuery(() => getAppStateFromDB());
  const boardsResult = useLiveQuery(async () => await listBoardsFromDB());
  const boardMetas = boardsResult?.success ? boardsResult.data : [];
  const activeBoardId = appStateResult?.success ? appStateResult.data.activeId : null;
  const resolvedBoardId =
    activeBoardId && boardMetas.some((b) => b.id === activeBoardId)
      ? activeBoardId
      : (boardMetas[0]?.id ?? null);
  const activeBoardResult = useLiveQuery(
    async () => (resolvedBoardId ? await getBoardFromDB(resolvedBoardId) : null),
    [resolvedBoardId],
  );
  const activeBoard = activeBoardResult?.success ? activeBoardResult.data : null;
  const theme: Theme = appStateResult?.success ? appStateResult.data.theme : "system";
  const NEXT_THEME: Record<Theme, Theme> = {
    system: "light",
    light: "dark",
    dark: "system",
  };
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }
  }, [theme]);
  const handleCycleTheme = (): void => {
    void (async () => {
      const result = await updateAppStateInDB({ theme: NEXT_THEME[theme] });
      if (!result.success) {
        console.error("[cycleTheme] Save error:", result.error);
      }
    })();
  };
  if (boardsResult === undefined || appStateResult === undefined) {
    return <div className="min-h-dvh" aria-busy="true" />;
  }
  if (!boardsResult.success) {
    return (
      <div className="flex min-h-dvh items-center justify-center p-6 text-sm text-muted">
        {boardsResult.error}
      </div>
    );
  }
  const isLoadingBoard = resolvedBoardId !== null && activeBoardResult === undefined;

  const updateActiveBoard = (
    label: string,
    updater: (board: Board) => Result<Board, unknown>,
  ): void => {
    if (!resolvedBoardId) return;
    const targetBoardId = resolvedBoardId;
    void (async () => {
      const current = await getBoardFromDB(targetBoardId);
      if (!current.success) {
        console.error(`[${label}] Load error:`, current.error);
        return;
      }
      const updated = updater(current.data);
      if (!updated.success) {
        console.error(`[${label}] Domain error:`, updated.error);
        return;
      }
      const saved = await updateBoardInDB({
        id: targetBoardId,
        title: updated.data.title,
        columns: updated.data.columns,
        icon: updated.data.icon,
      });
      if (!saved.success) {
        console.error(`[${label}] Save error:`, saved.error);
      }
    })();
  };

  const handleSelectBoard = (boardId: BoardId): void => {
    void (async () => {
      const result = await updateAppStateInDB({ activeId: boardId });
      if (!result.success) {
        console.error("[selectBoard] Save error:", result.error);
      }
    })();
  };

  const handleAddBoard = (input: BoardInput): void => {
    void (async () => {
      const result = await createBoardInDB({
        title: input.title,
        icon: input.icon,
        columns: [],
      });
      if (!result.success) {
        console.error("[createBoard] Error:", result.error);
        return;
      }
      const stateResult = await updateAppStateInDB({ activeId: result.data.id });
      if (!stateResult.success) {
        console.error("[createBoard] AppState error:", stateResult.error);
      }
    })();
  };

  const handleDeleteBoard = (): void => {
    if (!resolvedBoardId) return;
    const targetBoardId = resolvedBoardId;
    const currentIndex = boardMetas.findIndex((b) => b.id === targetBoardId);
    const nextActive =
      currentIndex !== -1
        ? (boardMetas[currentIndex - 1] ?? boardMetas[currentIndex + 1] ?? null)
        : null;
    void (async () => {
      const result = await deleteBoardFromDB(targetBoardId);
      if (!result.success) {
        console.error("[deleteBoard] Error:", result.error);
        return;
      }
      const stateResult = await updateAppStateInDB({ activeId: nextActive?.id ?? null });
      if (!stateResult.success) {
        console.error("[deleteBoard] AppState error:", stateResult.error);
      }
    })();
  };

  const handleUpdateBoard = (input: BoardInput): void =>
    updateActiveBoard("updateBoard", (b) => updateBoard(b, input));

  const handleAddColumn = (input: AddColumnInput): void =>
    updateActiveBoard("addColumn", (b) => addColumn(b, input));

  const handleUpdateColumn = (columnId: ColumnId, input: AddColumnInput): void =>
    updateActiveBoard("updateColumn", (b) => updateColumn(b, columnId, input));

  const handleDeleteColumn = (columnId: ColumnId): void =>
    updateActiveBoard("deleteColumn", (b) => deleteColumn(b, columnId));

  const handleAddCard = (columnId: ColumnId, input: CardFormValues): void =>
    updateActiveBoard("addCard", (b) => addCard(b, columnId, input));

  const handleUpdateCard = (cardId: CardId, input: CardInput): void =>
    updateActiveBoard("updateCard", (b) => updateCard(b, cardId, input));

  const handleDeleteCard = (cardId: CardId): void =>
    updateActiveBoard("deleteCard", (b) => deleteCard(b, cardId));

  const handleMoveCard = (cardId: CardId, targetId: ColumnId): void =>
    updateActiveBoard("moveCard", (b) => moveCard(b, cardId, targetId));

  return (
    <div className="flex min-h-dvh flex-col sm:h-dvh sm:flex-row">
      <Sidebar
        boards={boardMetas}
        activeBoardId={activeBoardId ?? null}
        theme={theme}
        onSelectBoard={handleSelectBoard}
        onAddBoard={handleAddBoard}
        onCycleTheme={handleCycleTheme}
      />
      <div className="min-w-0 flex-1">
        {isLoadingBoard ? (
          <main className="flex-1" aria-busy="true" />
        ) : activeBoard ? (
          <BoardView
            board={activeBoard}
            onMoveCard={handleMoveCard}
            onAddCard={handleAddCard}
            onUpdateCard={handleUpdateCard}
            onDeleteCard={handleDeleteCard}
            onAddColumn={handleAddColumn}
            onUpdateBoard={handleUpdateBoard}
            onDeleteBoard={handleDeleteBoard}
            onDeleteColumn={handleDeleteColumn}
            onUpdateColumn={handleUpdateColumn}
          />
        ) : (
          <main className="flex flex-1 items-center justify-center p-6 text-sm text-muted">
            No boards yet. Create one in the sidebar.
          </main>
        )}
      </div>
    </div>
  );
}

export { App };
