import { useBackpack } from "./hooks/useBackpack";
import ScenarioSelector from "./components/ScenarioSelector";
import ItemCard from "./components/ItemCard";
import Backpack from "./components/Backpack";
import SurvivalResult from "./components/SurvivalResult";
import HighScores from "./components/HighScores";

export default function App() {
  const {
    items,
    scenarios,
    scenario,
    selectedItems,
    totalWeight,
    remainingWeight,
    score,
    highScores,
    highScore,
    isFinished,
    isSelected,
    canAddItem,
    toggleItem,
    resetBackpack,
    changeScenario,
    finishGame,
  } = useBackpack();

  return (
    <main className="relative isolate mx-auto max-w-360 p-3 sm:p-5 lg:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(17, 23, 18, 0.80),
              rgba(17, 23, 18, 0.92)
            ),
            url("${scenario.background}")
          `,
        }}
      />
      <header className="mb-8 border-b border-border py-8 text-center">
        <h1 className="mb-3 text-3xl font-bold uppercase tracking-wide text-primary-hover sm:text-4xl lg:text-5xl">
          Survival Backpack
        </h1>

        <p className="text-muted">
          Choose your equipment wisely.
        </p>
      </header>

      <ScenarioSelector
        scenarios={scenarios}
        selectedScenario={scenario}
        onSelect={changeScenario}
      />

      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_300px] min-[1101px]:grid-cols-[minmax(0,1fr)_340px]">
        <section>
          <h2 className="mb-5 text-xl font-bold">
            Available Equipment
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 min-[1101px]:grid-cols-3">
            {items.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                selected={isSelected(item)}
                disabled={
                  isFinished ||
                  (!isSelected(item) && !canAddItem(item))
                }
                onToggle={toggleItem}
              />
            ))}
          </div>
        </section>

        <aside className="flex flex-col gap-5">
          <Backpack
            selectedItems={selectedItems}
            totalWeight={totalWeight}
            maxWeight={scenario.maxWeight}
            remainingWeight={remainingWeight}
          />

          {isFinished ? (
            <SurvivalResult
              score={score}
              maxScore={scenario.maxScore}
              highScore={highScore}
              onReset={resetBackpack}
            />
          ) : (
            <div className="flex flex-col gap-3">
              <button
                className="rounded-lg border border-primary bg-primary px-5 py-3.5 font-bold text-background transition-colors enabled:hover:bg-primary-hover disabled:opacity-40"
                disabled={selectedItems.length === 0}
                onClick={finishGame}
              >
                Start Survival
              </button>

              <button
                className="rounded-lg border border-border px-5 py-3.5 font-bold text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
                onClick={resetBackpack}
              >
                Reset Backpack
              </button>
            </div>
          )}

          <HighScores
            scenarios={scenarios}
            highScores={highScores}
          />
        </aside>
      </div>
    </main>
  );
}