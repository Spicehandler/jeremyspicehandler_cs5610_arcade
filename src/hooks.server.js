import { api } from '#lib/server/api.js';

export async function handle({ event, resolve }) {
    const token = event.cookies.get('sessions') ?? null;
    event.locals.token = token;
    event.locals.user = null;

    if (token) {
        try {
            const res = await api('/api/auth/me', { token });
            if (res.ok) {
                event.locals.user = res.data;
            } else {
                event.cookies.delete('session', { path: '/' });
            }
        } catch (err) {
            console.error('Could not reach API:', err.message);
        }
    }
    return resolve(event);
}