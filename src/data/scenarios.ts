import type { Scenario } from "../types/scenario";
import forestBackground from "../assets/backgrounds/forest.webp";
import desertBackground from "../assets/backgrounds/desert.webp";
import mountainBackground from "../assets/backgrounds/mountain.webp";
import islandBackground from "../assets/backgrounds/island.webp";

export const scenarios: Scenario[] = [
    {
        id: "forest",
        name: "Lost in the Forest",
        description: "You are lost in a dense forest and must survive for 72 hours.",
        icon: "🌲",
        maxWeight: 10,
        maxScore: 195,
        background: forestBackground
    },
    {
        id: "desert",
        name: "Desert Survival",
        description: "You are stranded in a vast desert with extreme temperatures.",
        icon: "🏜️",
        maxWeight: 10,
        maxScore: 160,
        background: desertBackground
    },
    {
        id: "mountain",
        name: "Frozen Mountain",
        description: "You are trapped in a snowy mountain with freezing temperatures.",
        icon: "🏔️",
        maxWeight: 10,
        maxScore: 195,
        background: mountainBackground
    },
    {
        id: "island",
        name: "Deserted Island",
        description: "You are stranded on an uninhabited tropical island.",
        icon: "🏝️",
        maxWeight: 10,
        maxScore: 200,
        background: islandBackground
    },
];