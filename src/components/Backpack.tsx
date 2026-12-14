import type { Item } from "../types/item";

type BackpackProps = {
    selectedItems: Item[];
    totalWeight: number;
    maxWeight: number;
    remainingWeight: number;
};

export default function Backpack({
    selectedItems,
    totalWeight,
    maxWeight,
    remainingWeight,
}: BackpackProps) {
    const capacityPercentage = (totalWeight / maxWeight) * 100;

    return (
        <section className="rounded-xl border border-border bg-surface p-4 sm:p-6">
        <h2 className="mb-5 text-xl font-bold text-primary-hover">
            🎒 Your Backpack
        </h2>

        <p className="my-3 text-muted">
            {totalWeight} / {maxWeight} kg
        </p>

        <div
            className="h-3 overflow-hidden rounded-full border border-border bg-background"
            role="progressbar"
            aria-label="Backpack capacity"
            aria-valuenow={totalWeight}
            aria-valuemin={0}
            aria-valuemax={maxWeight}
        >
            <div
            className="h-full rounded-full bg-linear-to-r from-[#577b3c] to-primary-hover transition-all duration-300 motion-reduce:transition-none"
            style={{ width: `${capacityPercentage}%` }}
            />
        </div>

        <p className="my-3 text-muted">
            {remainingWeight} kg remaining
        </p>

        <h3 className="mb-3 mt-6 font-bold">
            Selected items ({selectedItems.length})
        </h3>

        {selectedItems.length === 0 ? (
            <p className="text-sm text-muted">
            Your backpack is empty.
            </p>
        ) : (
            <ul className="flex flex-col gap-2">
            {selectedItems.map((item) => (
                <li
                key={item.id}
                className="flex items-center justify-between gap-2.5 rounded-lg bg-background p-3 text-sm"
                >
                <span>
                    {item.icon} {item.name}
                </span>

                <span className="whitespace-nowrap text-muted">
                    {item.weight} kg
                </span>
                </li>
            ))}
            </ul>
        )}
        </section>
    );
}