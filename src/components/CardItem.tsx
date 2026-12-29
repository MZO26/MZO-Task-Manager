import { CardForm, type CardFormValues } from "@/components/CardForm";
import type { Card, CardId } from "@/schemas/board-schema";
import { formatCreatedAt } from "@/utils/date";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Trash2 } from "lucide-react";
import { useState } from "react";

type CardItemProps = {
  card: Card;
  canMoveLeft: boolean;
  canMoveRight: boolean;
  onMoveLeft: (cardId: CardId) => void;
  onMoveRight: (cardId: CardId) => void;
  onUpdate: (cardId: CardId, input: CardFormValues) => void;
  onDelete: (cardId: CardId) => void;
};

const BUTTON_CLASS =
  "flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded border border-line text-muted enabled:hover:bg-surface enabled:hover:text-ink focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-8 sm:min-w-8";

function CardItem({
  card,
  canMoveLeft,
  canMoveRight,
  onMoveLeft,
  onMoveRight,
  onUpdate,
  onDelete,
}: CardItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const hasDescription = card.description.trim().length > 0;
  if (isEditing) {
    return (
      <li className="rounded-md border border-accent bg-surface p-3">
        <CardForm
          mode="edit"
          initialTitle={card.title}
          initialDescription={card.description}
          onSubmit={(values) => {
            onUpdate(card.id, values);
            setIsEditing(false);
          }}
          onCancel={() => setIsEditing(false)}
        />
      </li>
    );
  }
  return (
    <article className="flex flex-col gap-2 rounded-lg border border-line bg-card p-3 wrap-break-word">
      <button
        type="button"
        onClick={() => setIsEditing(true)}
        className="w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-accent"
      >
        <h3 className="font-medium text-ink">{card.title}</h3>
      </button>
      {hasDescription && <p className="text-sm whitespace-pre-line text-ink">{card.description}</p>}
      <footer className="flex items-center justify-between">
        <time dateTime={card.created_at} className="text-xs text-muted">
          {formatCreatedAt(card.created_at)}
        </time>
        <div className="flex gap-1">
          <button
            type="button"
            title="Move card to previous column"
            disabled={!canMoveLeft}
            onClick={() => onMoveLeft(card.id)}
            className={BUTTON_CLASS}
          >
            <ArrowUp className="size-4 sm:hidden" />
            <ArrowLeft className="hidden size-4 sm:block" />
          </button>
          <button
            type="button"
            title="Move card to next column"
            disabled={!canMoveRight}
            onClick={() => onMoveRight(card.id)}
            className={BUTTON_CLASS}
          >
            <ArrowDown className="size-4 sm:hidden" />
            <ArrowRight className="hidden size-4 sm:block" />
          </button>
          {!isEditing && (
            <button
              type="button"
              title="Delete card"
              onClick={() => onDelete(card.id)}
              className={BUTTON_CLASS}
            >
              <Trash2 className="size-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}

export { CardItem };
export type { CardItemProps };
