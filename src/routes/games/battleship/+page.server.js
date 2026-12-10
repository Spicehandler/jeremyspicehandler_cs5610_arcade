import { fail, redirect } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';

export async function load({ locals }) {
    if (!locals.user) {
        redirect(303, '/login');
    }
    const res = await api('/api/games', { token: locals.token });
    if (!res.ok) {
        return { openGames: [], myGames: [], loadError: res.data?.error ?? 'Could not load games' };
    }
    return { openGames: res.data.openGames, myGames: res.data.myGames, loadError: null };
}

export const actions = {
    create: async ({ locals }) => {
        const res = await api('/api/games', { method: 'POST', token: locals.token });
        if (!res.ok) {
            return fail(res.status, { error: res.data?.error ?? 'Could not create game' });
        }
        redirect(303, `/games/battleship/${res.data.id}`);
    },

    join: async ({ request, locals }) => {
        const form = await request.formData();
        const id = form.get('id');
        const res = await api(`/api/games/${id}/players`, { method: 'POST', token: locals.token });
        if (!res.ok) {
            return fail(res.status, { error: res.data?.error ?? 'Could not join game' });
        }
        redirect(303, `/games/battleship/${id}`);
    },
};