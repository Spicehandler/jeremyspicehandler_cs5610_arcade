<script>
    import BattleshipBoard from '#lib/components/BattleshipBoard.svelte';

    let { data, form } = $props();

    const game = $derived(data.game);
    const isPlayerView = $derived(Boolean(data.game.myBoard));
    const canFire = $derived(isPlayerView && game.status === 'active' && game.yourTurn);

    const message = $derived.by(() => {
        if (game.status === 'waiting') return 'Waiting for an opponent to join. Share this page’s link.';
        if (game.status === 'active') {
            return game.yourTurn
                ? 'Your turn: pick a square on the enemy board.'
                : 'Opponent’s turn. Refresh to see their move.';
        }
        if (!isPlayerView) return 'Game over.';
        return game.winner === data.user?.id ? 'You won!' : 'You lost.';
    });
</script>

<h1>Battleship</h1>
<p role="status" class="status">{message}</p>
{#if form?.error}<p role="alert">{form.error}</p>{/if}
<a class="btn" href={`/games/battleship/${game.id}`} data-sveltekit-reload>Refresh</a>

<div class="boards">
    {#if isPlayerView}
        <form method="POST" action="?/fire">
            <BattleshipBoard board={game.opponentBoard} title="Enemy waters" interactive {canFire} />
        </form>
        <BattleshipBoard board={game.myBoard} title="Your fleet" />
    {:else}
        <BattleshipBoard board={game.boards[0]} title="Player 1’s fleet" />
        <BattleshipBoard board={game.boards[1]} title="Player 2’s fleet" />
    {/if}
</div>

<style>
    .status { font-size: 1.25rem; font-weight: 700; }
    .boards {
        display: flex;
        flex-wrap: wrap;
        gap: 1.5rem;
        justify-content: center;
        margin-top: 1rem;
    }
</style>