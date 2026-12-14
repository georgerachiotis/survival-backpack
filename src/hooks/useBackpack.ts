import { useState, useEffect } from "react";
import { items } from "../data/items";
import { scenarios } from "../data/scenarios";
import type { Item } from "../types/item";
import type { Scenario, HighScores } from "../types/scenario";

const STORAGE_KEY = "survival-backpack-high-scores";

const initialHighScores: HighScores = {
    forest: 0,
    desert: 0,
    mountain: 0,
    island: 0,
};

export function useBackpack() {
    const [scenario, setScenario] = useState<Scenario>(scenarios[0]);
    const [selectedItems, setSelectedItems] = useState<Item[]>([]);
    const [isFinished, setIsFinished] = useState(false);

    const totalWeight = selectedItems.reduce(
        (total, item) => total + item.weight,
        0
    );

    const remainingWeight = scenario.maxWeight - totalWeight;

    const score = selectedItems.reduce(
        (total, item) => total + item.survivalPoints[scenario.id],
        0
    );

    const [highScores, setHighScores] = useState<HighScores>(() => {
        const savedScores = localStorage.getItem(STORAGE_KEY);

        if (savedScores) {
            try {
            return {
                ...initialHighScores,
                ...JSON.parse(savedScores),
            };
            } catch {
            return initialHighScores;
            }
        }

        return initialHighScores;
    });

    useEffect(() => {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(highScores)
        );
    }, [highScores]);

    function isSelected(item: Item): boolean {
        return selectedItems.some(
        (selectedItem) => selectedItem.id === item.id
        );
    }

    function canAddItem(item: Item): boolean {
        return totalWeight + item.weight <= scenario.maxWeight;
    }

    function toggleItem(item: Item) {
        if (isFinished) return;

        if (isSelected(item)) {
        setSelectedItems((prev) =>
            prev.filter((selectedItem) => selectedItem.id !== item.id)
        );
        } else if (canAddItem(item)) {
        setSelectedItems((prev) => [...prev, item]);
        }
    }

    function resetBackpack() {
        setSelectedItems([]);
        setIsFinished(false);
    }

    function changeScenario(newScenario: Scenario) {
        setScenario(newScenario);
        resetBackpack();
    }

    function finishGame() {
        if (selectedItems.length === 0 || isFinished) return;

        setHighScores((prev) => ({
            ...prev,
            [scenario.id]: Math.max(prev[scenario.id], score),
        }));

        setIsFinished(true);
    }

    return {
        items,
        scenarios,
        scenario,
        selectedItems,
        totalWeight,
        remainingWeight,
        score,
        highScores,
        highScore: highScores[scenario.id],
        isFinished,
        isSelected,
        canAddItem,
        toggleItem,
        resetBackpack,
        changeScenario,
        finishGame,
    };
}