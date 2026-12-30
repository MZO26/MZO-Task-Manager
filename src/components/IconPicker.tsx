import { BOARD_ICON_KEYS, type BoardIconKey } from "@/schemas/icon-schema";
import { BOARD_ICONS } from "@/utils/icons";

type IconPickerProps = {
  value: BoardIconKey;
  onChange: (icon: BoardIconKey) => void;
};

const ICON_BUTTON_CLASS =
  "flex size-11 cursor-pointer items-center justify-center rounded-md border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:size-8";

function IconPicker({ value, onChange }: IconPickerProps) {
  return (
    <fieldset>
      <legend className="mb-1.5 px-1 text-xs font-medium text-muted">Icons</legend>
      <div className="grid max-h-52 grid-cols-4 place-items-center gap-1.5 overflow-y-auto p-1 sm:grid-cols-5">
        {BOARD_ICON_KEYS.map((iconKey) => {
          const IconComponent = BOARD_ICONS[iconKey];
          const isSelected = value === iconKey;
          return (
            <button
              key={iconKey}
              type="button"
              onClick={() => onChange(iconKey)}
              title={iconKey}
              aria-label={iconKey}
              aria-pressed={isSelected}
              className={`${ICON_BUTTON_CLASS} ${
                isSelected
                  ? "border-accent bg-accent text-on-accent"
                  : "border-line bg-card text-muted hover:border-accent hover:text-ink"
              }`}
            >
              <IconComponent className="size-4" />
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export { IconPicker };
export type { IconPickerProps };
