import { BoardIconSchema } from "@/schemas/icon-schema";
import { z } from "zod";

const UNTITLED_BOARD = "Untitled Board";
const UNTITLED_COLUMN = "New Column";

const BoardIdSchema = z.uuid().brand<"BoardID">();
const ColumnIdSchema = z.uuid().brand<"ColumnID">();
const CardIdSchema = z.uuid().brand<"CardID">();

const createTitleSchema = (fallback: string, maxLength: number) =>
  z
    .string()
    .trim()
    .max(maxLength)
    .transform((val) => (val.length === 0 ? fallback : val));

const BoardTitleSchema = createTitleSchema(UNTITLED_BOARD, 50);
const ColumnTitleSchema = createTitleSchema(UNTITLED_COLUMN, 40);
const CardTitleSchema = z.string().trim().min(1).max(120);

const PlainTextSchema = z.string().default("");
const DateSchema = z.iso.datetime();

const CardSchema = z.object({
  id: CardIdSchema,
  title: CardTitleSchema,
  description: PlainTextSchema,
  created_at: DateSchema,
});

const ColumnSchema = z.object({
  id: ColumnIdSchema,
  title: ColumnTitleSchema.default(UNTITLED_COLUMN),
  cards: z.array(CardSchema).default([]),
});

const BoardMetaSchema = z.object({
  id: BoardIdSchema,
  title: BoardTitleSchema.default(UNTITLED_BOARD),
  created_at: DateSchema,
  updated_at: DateSchema,
  icon: BoardIconSchema.optional().default("kanban"),
});

const BoardContentSchema = z.object({
  id: BoardIdSchema,
  columns: z.array(ColumnSchema).default([]),
});

const BoardSchema = BoardMetaSchema.extend(BoardContentSchema.shape);

const CreateBoardSchema = z.object({
  title: BoardTitleSchema.default(UNTITLED_BOARD),
  columns: z.array(ColumnSchema).default([]),
  icon: BoardIconSchema.default("kanban"),
});

const UpdateBoardSchema = z.object({
  id: BoardIdSchema,
  title: BoardTitleSchema.optional(),
  columns: z.array(ColumnSchema).optional(),
  icon: BoardIconSchema.optional(),
});

const BoardInputSchema = BoardSchema.pick({
  title: true,
  icon: true,
});

const CardInputSchema = CardSchema.pick({
  title: true,
  description: true,
});

type CardInput = z.infer<typeof CardInputSchema>;
type BoardId = z.infer<typeof BoardIdSchema>;
type ColumnId = z.infer<typeof ColumnIdSchema>;
type CardId = z.infer<typeof CardIdSchema>;
type Card = z.infer<typeof CardSchema>;
type Column = z.infer<typeof ColumnSchema>;
type BoardMeta = z.infer<typeof BoardMetaSchema>;
type BoardContent = z.infer<typeof BoardContentSchema>;
type Board = z.infer<typeof BoardSchema>;
type CreateBoardPayload = z.input<typeof CreateBoardSchema>;
type UpdateBoardPayload = z.input<typeof UpdateBoardSchema>;
type BoardInput = z.infer<typeof BoardInputSchema>;

function createBoardId(): BoardId {
  return BoardIdSchema.parse(crypto.randomUUID());
}

function createColumnId(): ColumnId {
  return ColumnIdSchema.parse(crypto.randomUUID());
}

function createCardId(): CardId {
  return CardIdSchema.parse(crypto.randomUUID());
}

function isValidBoardId(id: unknown): id is BoardId {
  return BoardIdSchema.safeParse(id).success;
}

export {
  BoardContentSchema,
  BoardIdSchema,
  BoardInputSchema,
  BoardMetaSchema,
  BoardSchema,
  CardIdSchema,
  CardSchema,
  ColumnIdSchema,
  ColumnSchema,
  createBoardId,
  CreateBoardSchema,
  createCardId,
  createColumnId,
  isValidBoardId,
  UpdateBoardSchema,
};

export type {
  Board,
  BoardContent,
  BoardId,
  BoardInput,
  BoardMeta,
  Card,
  CardId,
  CardInput,
  Column,
  ColumnId,
  CreateBoardPayload,
  UpdateBoardPayload,
};
