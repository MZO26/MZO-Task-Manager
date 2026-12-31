import { DEFAULT_APP_STATE, ERROR_MESSAGES } from "@/constants";
import {
  type AppState,
  AppStateSchema,
  type UpdateAppStatePayload,
  UpdateAppStateSchema,
} from "@/schemas/app-state-schema";
import {
  type Board,
  type BoardContent,
  type BoardId,
  BoardIdSchema,
  type BoardMeta,
  BoardMetaSchema,
  BoardSchema,
  type CreateBoardPayload,
  CreateBoardSchema,
  type UpdateBoardPayload,
  UpdateBoardSchema,
} from "@/schemas/board-schema";
import { db } from "@/storage/db";
import type { ErrorMessage, Result } from "@/types";
import { validation } from "@/utils/helpers";
import z from "zod";

async function getBoardFromDB(id: BoardId): Promise<Result<Readonly<Board>, ErrorMessage>> {
  const validId = validation(BoardIdSchema, id);
  if (!validId.success) {
    return { success: false, error: ERROR_MESSAGES.CONTENT_GET };
  }
  try {
    const [meta, content] = await db.transaction("r", db.boardMeta, db.boardContent, () =>
      Promise.all([db.boardMeta.get(validId.data), db.boardContent.get(validId.data)]),
    );
    if (!meta || !content) {
      return { success: false, error: ERROR_MESSAGES.CONTENT_NOT_FOUND };
    }
    const valid = validation(BoardSchema, { ...meta, ...content });
    if (!valid.success) {
      return { success: false, error: ERROR_MESSAGES.VALIDATION };
    }
    return { success: true, data: valid.data };
  } catch (error) {
    console.error("[getBoard]:", error);
    return { success: false, error: ERROR_MESSAGES.UNKNOWN };
  }
}

async function createBoardInDB(
  payload: CreateBoardPayload,
): Promise<Result<Readonly<Board>, ErrorMessage>> {
  const valid = validation(CreateBoardSchema, payload);
  if (!valid.success) {
    return { success: false, error: ERROR_MESSAGES.CONTENT_CREATE };
  }
  const now = new Date().toISOString();
  const id = crypto.randomUUID() as BoardId;
  const meta: Readonly<BoardMeta> = {
    id,
    title: valid.data.title,
    created_at: now,
    updated_at: now,
    icon: valid.data.icon,
  };
  const content: Readonly<BoardContent> = {
    id,
    columns: valid.data.columns,
  };
  try {
    await db.transaction("rw", db.boardMeta, db.boardContent, async () => {
      await db.boardMeta.add(meta);
      await db.boardContent.add(content);
    });
    return { success: true, data: { ...meta, ...content } };
  } catch (error) {
    console.error("[createBoard]:", error);
    return { success: false, error: ERROR_MESSAGES.CONTENT_CREATE };
  }
}

async function updateBoardInDB(
  payload: UpdateBoardPayload,
): Promise<Result<Readonly<Partial<BoardMeta>>, ErrorMessage>> {
  const valid = validation(UpdateBoardSchema, payload);
  if (!valid.success) {
    return { success: false, error: ERROR_MESSAGES.VALIDATION };
  }
  const now = new Date().toISOString();
  const { id, icon, title, columns } = valid.data;
  const metaChanges: Readonly<Partial<BoardMeta>> = {
    updated_at: now,
    ...(title !== undefined ? { title } : {}),
    ...(icon !== undefined ? { icon } : {}),
  };
  try {
    const updatedCount = await db.transaction("rw", db.boardMeta, db.boardContent, async () => {
      const count = await db.boardMeta.update(id, metaChanges);
      if (count === 0) return 0;
      if (columns !== undefined) {
        await db.boardContent.update(id, { columns });
      }
      return count;
    });
    if (updatedCount === 0) {
      return { success: false, error: ERROR_MESSAGES.CONTENT_NOT_FOUND };
    }
    return { success: true, data: { id, ...metaChanges } };
  } catch (error) {
    console.error("[updateBoard]:", error);
    return { success: false, error: ERROR_MESSAGES.UNKNOWN };
  }
}

async function deleteBoardFromDB(id: BoardId): Promise<Result<BoardId, ErrorMessage>> {
  const validId = validation(BoardIdSchema, id);
  if (!validId.success) {
    return { success: false, error: ERROR_MESSAGES.VALIDATION };
  }
  try {
    await db.transaction("rw", db.boardMeta, db.boardContent, async () => {
      await db.boardMeta.delete(validId.data);
      await db.boardContent.delete(validId.data);
    });
    return { success: true, data: validId.data };
  } catch (error) {
    console.error("[deleteBoard]:", error);
    return { success: false, error: ERROR_MESSAGES.CONTENT_DELETE };
  }
}

async function listBoardsFromDB(): Promise<Result<readonly BoardMeta[], ErrorMessage>> {
  try {
    const listedBoards = await db.boardMeta.orderBy("created_at").toArray();
    const valid = validation(z.array(BoardMetaSchema), listedBoards);
    if (!valid.success) {
      return { success: false, error: ERROR_MESSAGES.VALIDATION };
    }
    return { success: true, data: valid.data };
  } catch (error) {
    console.error("[listBoards]:", error);
    return { success: false, error: ERROR_MESSAGES.UNKNOWN };
  }
}

async function getAppStateFromDB(): Promise<Result<Readonly<AppState>, ErrorMessage>> {
  try {
    const state = await db.appState.get("app");
    if (!state) {
      return { success: true, data: DEFAULT_APP_STATE };
    }
    const valid = validation(AppStateSchema, state);
    if (!valid.success) {
      return { success: false, error: ERROR_MESSAGES.VALIDATION };
    }
    return valid;
  } catch (error) {
    console.error("[getAppState]:", error);
    return { success: false, error: ERROR_MESSAGES.UNKNOWN };
  }
}

async function updateAppStateInDB(
  payload: UpdateAppStatePayload,
): Promise<Result<Readonly<AppState>, ErrorMessage>> {
  const valid = validation(UpdateAppStateSchema, payload);
  if (!valid.success) {
    return { success: false, error: ERROR_MESSAGES.VALIDATION };
  }
  try {
    return await db.transaction(
      "rw",
      db.appState,
      async (): Promise<Result<Readonly<AppState>, ErrorMessage>> => {
        const existing = await db.appState.get("app");
        const baseResult = existing
          ? validation(AppStateSchema, existing)
          : { success: true, data: DEFAULT_APP_STATE };
        if (!baseResult.success) {
          return { success: false, error: ERROR_MESSAGES.VALIDATION };
        }
        const nextState: Readonly<AppState> = {
          ...baseResult.data,
          ...(valid.data.activeId !== undefined ? { activeId: valid.data.activeId } : {}),
          ...(valid.data.theme !== undefined ? { theme: valid.data.theme } : {}),
        };
        await db.appState.put(nextState);
        return { success: true, data: nextState };
      },
    );
  } catch (error) {
    console.error("[updateAppState]:", error);
    return { success: false, error: ERROR_MESSAGES.UNKNOWN };
  }
}

export {
  createBoardInDB,
  deleteBoardFromDB,
  getAppStateFromDB,
  getBoardFromDB,
  listBoardsFromDB,
  updateAppStateInDB,
  updateBoardInDB,
};
