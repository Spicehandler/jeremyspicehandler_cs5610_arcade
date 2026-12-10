<script>
    let { data, form } = $props();
</script>

<h1>Battleship</h1>

{#if data.loadError}<p role="alert">{data.loadError}</p>{/if}
{#if form?.error}<p role="alert">{form.error}</p>{/if}

<form method="POST" action="?/create">
    <button class="btn">New game</button>
</form>

<h2>My games</h2>
{#if data.myGames.length === 0}
    <p>You're not in any games yet.</p>
{:else}
    <ul>
        {#each data.myGames as game (game.id)}
            <li>
                <a href={`/games/battleship/${game.id}`}>Game {game.id.slice(-6)}</a>
                ({game.status})
            </li>
        {/each}
    </ul>
{/if}

<h2>Open games</h2>
{#if data.openGames.length === 0}
    <p>No games waiting for a player right now.</p>
{:else}
    <ul>
        {#each data.openGames as game (game.id)}
            <li>
                Game {game.id.slice(-6)}
                <form method="POST" action="?/join">
                    <input type="hidden" name="id" value={game.id} />
                    <button class="btn">Join</button>
                </form>
            </li>
        {/each}
    </ul>
{/if}