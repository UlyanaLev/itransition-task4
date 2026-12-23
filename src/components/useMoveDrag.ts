import { useState, type Dispatch, type DragEvent, type SetStateAction } from "react";
import type { MoveItem } from "../types/game";

interface DragState {
    from: number;
    over: number;
    positions: { top: number; height: number }[];
    step: number;
}

export function useMoveDrag(setDraft: Dispatch<SetStateAction<MoveItem[]>>) {
    const [drag, setDrag] = useState<DragState | null>(null);

    function startDrag(event: DragEvent<HTMLDivElement>, rowIndex: number, id: string) {
        const list = event.currentTarget.parentElement;
        if (!list) return;
        const rows = Array.from(list.querySelectorAll<HTMLElement>('[draggable="true"]'));
        const gap = rows.length > 1
            ? rows[1].offsetTop - rows[0].offsetTop - rows[0].offsetHeight
            : 0;
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", id);
        setDrag({
            from: rowIndex,
            over: rowIndex,
            // Layout offsets stay stable while rows are visually translated.
            positions: rows.map((row) => ({
                top: row.offsetTop,
                height: row.offsetHeight,
            })),
            step: event.currentTarget.offsetHeight + gap,
        });
    }

    function updateDrag(event: DragEvent<HTMLDivElement>) {
        if (!drag) return;
        event.preventDefault();
        const list = event.currentTarget;
        const pointer = event.clientY - list.getBoundingClientRect().top - list.clientTop + list.scrollTop;
        let target = drag.from;
        while (target < drag.positions.length - 1 && pointer >= drag.positions[target + 1].top + drag.positions[target + 1].height / 2)
            target += 1;
        while (target > 0 && pointer <= drag.positions[target - 1].top + drag.positions[target - 1].height / 2)
            target -= 1;
        if (target !== drag.over) setDrag({ ...drag, over: target });
    }

    function endDrag() {
        setDrag(null);
    }

    function dropMove(event: DragEvent<HTMLDivElement>) {
        event.preventDefault();
        if (!drag || drag.from === drag.over) return endDrag();
        const { from: sourceIndex, over: target } = drag;
        setDraft((previousDraft) => {
            if (sourceIndex >= previousDraft.length || target >= previousDraft.length)
                return previousDraft;
            const reorderedMoves = [...previousDraft];
            const [draggedMove] = reorderedMoves.splice(sourceIndex, 1);
            if (!draggedMove) return previousDraft;
            reorderedMoves.splice(target, 0, draggedMove);
            return reorderedMoves;
        });
        endDrag();
    }

    function getDragOffset(rowIndex: number) {
        if (!drag) return 0;
        if (rowIndex === drag.from) {
            const source = drag.positions[drag.from];
            const target = drag.positions[drag.over];
            return target.top - source.top +
                (drag.over > drag.from ? target.height - source.height : 0);
        }
        if (rowIndex > drag.from && rowIndex <= drag.over) return -drag.step;
        if (rowIndex < drag.from && rowIndex >= drag.over) return drag.step;
        return 0;
    }

    return { drag, startDrag, updateDrag, dropMove, endDrag, getDragOffset };
}
