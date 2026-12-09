import { fail, redirect } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';

export const actions = {
    default: async ({ request, cookies }) => {
        const form = await request.formData();
        const email = form.get('email');
        const password = form.get('password');

        const res = await api('/api/auth/login', { method: 'POST', body: { email, password } });
        if (!res.ok) {
            return fail(res.status, { email, error: res.data?.error ?? 'Login failed' });
        }

        cookies.set('session', res.data.token, { path: '/', maxAge: 60 * 60 * 24 * 7 });
        redirect(303, '/games/battleship');
    },
};