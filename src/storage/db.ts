import type { AppState } from "@/schemas/app-state-schema";
import type { BoardContent, BoardId, BoardMeta } from "@/schemas/board-schema";
import { Dexie, type Table } from "dexie";

const BOARD_DATABASE = "BoardDatabase";

type DexieDB = Dexie & {
  boardMeta: Table<BoardMeta, BoardId>;
  boardContent: Table<BoardContent, BoardId>;
  appState: Table<AppState, AppState["key"]>;
};

const db = new Dexie(BOARD_DATABASE) as DexieDB;

db.version(1).stores({
  boardMeta: "id, created_at, updated_at",
  boardContent: "id",
});

db.version(2).stores({
  appState: "key",
});

export { db };
