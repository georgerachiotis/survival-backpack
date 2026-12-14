import type {
    Scenario,
    HighScores as HighScoresType,
} from "../types/scenario";

type HighScoresProps = {
    scenarios: Scenario[];
    highScores: HighScoresType;
};

export default function HighScores({
    scenarios,
    highScores,
}: HighScoresProps) {
    return (
        <section className="rounded-xl border border-border bg-surface p-4 sm:p-6">
        <h2 className="mb-5 text-xl font-bold text-gold">
            🏆 High Scores
        </h2>

        <ul className="flex flex-col gap-3">
            {scenarios.map((scenario) => (
            <li
                key={scenario.id}
                className="flex items-center justify-between gap-2.5 border-b border-border pb-3 text-sm last:border-b-0 last:pb-0"
            >
                <span>
                {scenario.icon} {scenario.name}
                </span>

                <strong className="whitespace-nowrap text-gold">
                {highScores[scenario.id]} pts
                </strong>
            </li>
            ))}
        </ul>
        </section>
    );
}