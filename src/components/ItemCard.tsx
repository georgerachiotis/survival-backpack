import type { Item } from "../types/item";

type ItemCardProps = {
    item: Item;
    selected: boolean;
    disabled: boolean;
    onToggle: (item: Item) => void;
};

export default function ItemCard({
    item,
    selected,
    disabled,
    onToggle,
}: ItemCardProps) {
    return (
        <button
        className={`
            flex flex-col items-start gap-2.5
            rounded-xl border p-3.5 text-left sm:p-5
            transition-all duration-200
            enabled:hover:border-primary
            motion-safe:enabled:hover:-translate-y-1
            ${
            selected
                ? "border-primary bg-surface-selected disabled:opacity-80"
                : "border-border bg-surface enabled:hover:bg-surface-hover disabled:opacity-40"
            }
        `}
        aria-pressed={selected}
        disabled={disabled}
        onClick={() => onToggle(item)}
        >
        <span className="text-4xl">
            {item.icon}
        </span>

        <h3 className="font-bold">
            {item.name}
        </h3>

        <p className="grow text-sm leading-relaxed text-muted">
            {item.description}
        </p>

        <span className="text-sm font-semibold text-primary-hover">
            {item.weight} kg
        </span>

        <span
            className={`
            mt-1 w-full border-t border-border
            pt-3 text-center text-sm
            ${selected ? "text-primary-hover" : "text-muted"}
            `}
        >
            {selected ? "Remove item" : "Add item"}
        </span>
        </button>
    );
}