<script>
    import { FLEET, isValidShot } from '@spicehandler/arcade-core';

    let { board, title, interactive = false, canFire = false } = $props();

    const sunk = $derived(sunkNames(board));

    function sunkNames(b) {
        const hits = {};
        for (const row of b) {
            for (const cell of row) {
                if (cell.ship && cell.shot) hits[cell.ship] = (hits[cell.ship] ?? 0) + 1;
            }
        }
        return new Set(FLEET.filter((s) => hits[s.name] === s.size).map((s) => s.name));
    }

    function stateOf(cell) {
        if (cell.shot && cell.ship) return sunk.has(cell.ship) ? 'sunk' : 'hit';
        if (cell.shot) return 'miss';
        if (cell.ship) return 'ship';
        return 'water';
    }

    const labels = { sunk: 'sunk', hit: 'hit', miss: 'miss', ship: 'ship', water: 'empty water' };
</script>

{#snippet icon(state)}
    {#if state === 'hit' || state === 'sunk'}
        <svg viewBox="0 0 10 10" aria-hidden="true">
            <path d="M2 2 L8 8 M8 2 L2 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
    {:else if state === 'miss'}
        <svg viewBox="0 0 10 10" aria-hidden="true">
            <circle cx="5" cy="5" r="2" fill="none" stroke="currentColor" stroke-width="1.2" />
        </svg>
    {:else if state === 'ship'}
        <svg viewBox="0 0 10 10" aria-hidden="true">
            <rect x="2.5" y="2.5" width="5" height="5" rx="1" fill="currentColor" />
        </svg>
    {/if}
{/snippet}

<section class="board-wrap">
    <h2>{title}</h2>
    <div class="bs-board">
        {#each board as row, y}
            {#each row as cell, x}
                {@const state = stateOf(cell)}
                {#if interactive}
                    <button
                        class="bs-cell {state}"
                        name="cell"
                        value={`${x},${y}`}
                        disabled={!canFire || !isValidShot(board, x, y)}
                        aria-label={`Row ${y + 1}, column ${x + 1}: ${cell.shot ? labels[state] : 'not fired at'}`}
                    >
                        {@render icon(state)}
                    </button>
                {:else}
                    <div class="bs-cell {state}" role="img" aria-label={`Row ${y + 1}, column ${x + 1}: ${labels[state]}`}>
                        {@render icon(state)}
                    </div>
                {/if}
            {/each}
        {/each}
    </div>
</section>

<style>
    .board-wrap { width: min(100%, 360px); }
    .bs-board {
        display: grid;
        grid-template-columns: repeat(10, 1fr);
        gap: 2px;
    }
    .bs-cell {
        aspect-ratio: 1;
        padding: 0;
        border: 1px solid #1c2e3d;
        background: #d6e8f3;
        color: #1c2e3d;
        display: grid;
        place-items: center;
    }
    .bs-cell svg { width: 70%; height: 70%; }
    .bs-cell.ship { background: #9aa9b6; }
    .bs-cell.hit { background: #f5c9c4; color: #8b1e16; }
    .bs-cell.sunk { background: #8b1e16; color: #ffffff; }
    button.bs-cell:not(:disabled) { cursor: pointer; }
    button.bs-cell:not(:disabled):hover { background: #b9d6ea; }
    button.bs-cell:focus-visible { outline: 3px solid #1f6fb2; outline-offset: 1px; }
</style>