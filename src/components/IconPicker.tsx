import { BOARD_ICON_KEYS, type BoardIconKey } from "@/schemas/icon-schema";
import { BOARD_ICONS } from "@/utils/icons";

type IconPickerProps = {
  value: BoardIconKey;
  onChange: (icon: BoardIconKey) => void;
};

const ICON_BUTTON_CLASS =
  "flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:min-h-8 sm:min-w-8";

function IconPicker({ value, onChange }: IconPickerProps) {
  return (
    <fieldset>
      <legend className="mb-1 w-full text-center text-xs text-muted">Icons</legend>
      <div className="flex flex-wrap gap-1.5 justify-center overflow-auto p-1.5">
        {BOARD_ICON_KEYS.map((iconKey) => {
          const IconComponent = BOARD_ICONS[iconKey];
          const isSelected = value === iconKey;
          return (
            <button
              key={iconKey}
              type="button"
              onClick={() => onChange(iconKey)}
              title={iconKey}
              className={`${ICON_BUTTON_CLASS} ${
                isSelected
                  ? "border-accent bg-accent text-on-accent"
                  : "border-line bg-card text-muted hover:text-ink"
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
