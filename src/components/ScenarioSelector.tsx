import type { Scenario } from "../types/scenario";

type ScenarioSelectorProps = {
    scenarios: Scenario[];
    selectedScenario: Scenario;
    onSelect: (scenario: Scenario) => void;
};

export default function ScenarioSelector({
    scenarios,
    selectedScenario,
    onSelect,
}: ScenarioSelectorProps) {
    return (
        <section className="mb-8">
        <h2 className="mb-4 text-xl font-bold">
            Choose your scenario
        </h2>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {scenarios.map((scenario) => (
            <button
                key={scenario.id}
                aria-pressed={selectedScenario.id === scenario.id}
                className={`
                flex flex-col items-center gap-3
                rounded-xl border px-3 py-6
                transition-all duration-200
                hover:border-primary
                motion-safe:hover:-translate-y-1
                ${
                    selectedScenario.id === scenario.id
                    ? "border-primary bg-surface-selected text-primary-hover"
                    : "border-border bg-surface hover:bg-surface-hover"
                }
                `}
                onClick={() => onSelect(scenario)}
            >
                <span className="text-4xl">
                {scenario.icon}
                </span>

                <h3 className="text-center text-sm font-semibold">
                {scenario.name}
                </h3>
            </button>
            ))}
        </div>

        <p className="mt-4 rounded-md border-l-4 border-primary bg-surface p-4 leading-relaxed text-muted">
            {selectedScenario.description}
        </p>
        </section>
    );
}