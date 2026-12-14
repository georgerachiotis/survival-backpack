import type { ScenarioId } from "./scenario";

export type Item = {
    id: number;
    name: string;
    description: string;
    icon: string;
    weight: number;
    survivalPoints: Record<ScenarioId, number>;
};