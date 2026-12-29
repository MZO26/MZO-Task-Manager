import { ERROR_MESSAGES } from "@/constants";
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
  createBoardId,
} from "@/schemas/board-schema";
import { db } from "@/storage/db";
import type { ErrorMessage, Result } from "@/types";
import { validation } from "@/utils/helpers";
import z from "zod";

async function getBoard(id: BoardId): Promise<Result<Board, ErrorMessage>> {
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

async function createBoard(payload: CreateBoardPayload): Promise<Result<Board, ErrorMessage>> {
  const valid = validation(CreateBoardSchema, payload);
  if (!valid.success) {
    return { success: false, error: ERROR_MESSAGES.CONTENT_CREATE };
  }
  const now = new Date().toISOString();
  const id = createBoardId();
  const meta: BoardMeta = {
    id,
    title: valid.data.title,
    created_at: now,
    updated_at: now,
    icon: "kanban",
  };
  const content: BoardContent = {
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

async function updateBoard(
  payload: UpdateBoardPayload,
): Promise<Result<Partial<BoardMeta>, ErrorMessage>> {
  const valid = validation(UpdateBoardSchema, payload);
  if (!valid.success) {
    return { success: false, error: ERROR_MESSAGES.VALIDATION };
  }
  const now = new Date().toISOString();
  const { id, title, columns } = valid.data;
  const metaChanges: Partial<BoardMeta> = {
    updated_at: now,
    ...(title !== undefined ? { title } : {}),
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

async function deleteBoard(id: BoardId): Promise<Result<BoardId, ErrorMessage>> {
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

async function listBoards(): Promise<Result<BoardMeta[], ErrorMessage>> {
  try {
    const listedBoards = await db.boardMeta.orderBy("updated_at").reverse().toArray();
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

export { createBoard, deleteBoard, getBoard, listBoards, updateBoard };
