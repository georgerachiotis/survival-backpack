export type ScenarioId = "forest" | "desert" | "mountain" | "island";

export type Scenario = {
    id: ScenarioId;
    name: string;
    description: string;
    icon: string;
    maxWeight: number;
    maxScore: number;
    background: string;
};

export type HighScores = Record<ScenarioId, number>;