type SurvivalResultProps = {
    score: number;
    maxScore: number;
    highScore: number;
    onReset: () => void;
};

export default function SurvivalResult({
    score,
    maxScore,
    highScore,
    onReset,
}: SurvivalResultProps) {
    const performance = (score / maxScore) * 100;

    function getRank() {
        if (performance >= 90) return "Survival Expert";
        if (performance >= 70) return "Experienced Survivor";
        if (performance >= 50) return "Survivor";

        return "Underprepared";
    }

    return (
        <section className="flex flex-col items-center gap-3.5 rounded-xl border border-primary bg-surface-selected p-4 text-center sm:p-6">
        <h2 className="text-xl font-bold text-primary-hover">
            Survival Results
        </h2>

        <p className="text-4xl font-extrabold text-primary-hover">
            {score} points
        </p>

        <p className="text-lg font-semibold text-primary-hover">
            {performance.toFixed(1)}% efficiency
        </p>

        <h3 className="text-lg font-bold">
            {getRank()}
        </h3>

        <p className="text-muted">
            Personal best: {highScore} points
        </p>

        {score === highScore && (
            <p className="font-semibold text-gold">
            🏆 Personal best achieved!
            </p>
        )}

        <button
            className="mt-2 w-full rounded-lg border border-primary bg-primary px-5 py-3.5 font-bold text-background transition-colors hover:bg-primary-hover"
            onClick={onReset}
        >
            Try again
        </button>
        </section>
    );
}