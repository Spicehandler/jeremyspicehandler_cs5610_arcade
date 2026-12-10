import { error, fail, redirect } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';

// GET handler: runs when the page is visited
export async function load({ params, locals }) {
    const res = await api(`/api/games/${params.id}`, { token: locals.token });
    if (res.status === 401) {
        redirect(303, '/login');        // not logged in: send them to log in
    }
    if (!res.ok) {
        error(res.status, res.data?.error ?? 'Could not load game');   // 403/404: show an error page
    }
    return { game: res.data };           // becomes data.game in +page.svelte
}

// POST handlers: run when a form on the page is submitted
export const actions = {
    fire: async ({ request, params, locals }) => {
        const form = await request.formData();
        const [x, y] = String(form.get('cell')).split(',').map(Number);   // "3,7" becomes 3 and 7
        const res = await api(`/api/games/${params.id}/shots`, {
            method: 'POST',
            token: locals.token,
            body: { x, y },
        });
        if (!res.ok) {
            return fail(res.status, { error: res.data?.error ?? 'Shot failed' });   // like returning 400 in Hono
        }
    },
};