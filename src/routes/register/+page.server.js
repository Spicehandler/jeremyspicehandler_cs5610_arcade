import { fail, redirect } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';

export const actions = {
    default: async ({ request, cookies }) => {
        const form = await request.formData();
        const email = form.get('email');
        const password = form.get('password');
        const confirm = form.get('confirm');

        if (password !== confirm) {
            return fail(400, { email, error: 'Passwords do not match'});
        }

        const signupRes = await api('/api/auth/signup', { method: 'POST', body: { email, password } });
        if (!signupRes.ok) {
            return fail(signupRes.status, { email, error: signupRes.data?.error ?? 'Signup failed' });
        }

        const loginRes = await api('/api/auth/login', { method: 'POST', body: { email, password } });
        if (!loginRes.ok) {
            return fail(loginRes.status, { email, error: 'Account created, but login failed. Try logging in.' });
        }

        cookies.set('session', loginRes.data.token, { path: '/', maxAge: 60 * 60 * 24 * 7 });
        redirect(303, '/games/battleship');
    },
};