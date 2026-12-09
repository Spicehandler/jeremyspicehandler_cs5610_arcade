import { redirect } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';

export const actions = {
    default: async ({ locals, cookies }) => {
        if (locals.token) {
            await api('/api/auth/logout', { method: 'POST', token: locals.token });
        }
        cookies.delete('session', { path: '/' });
        redirect(303, '/');
    },
};