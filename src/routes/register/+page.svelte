<script>
    import { fail } from '@sveltejs/kit';

    let { form } = $props();
</script>

<h1>Sign up</h1>
<form method="POST">
    <label>Email <input name="email" type="email" value={form?.email ?? ''} required/></label>
    <label>Password <input name="password" type="password" required /></label>
    <label>Confirm password <input name="confirm" type="password" required /></label>
    {#if form?.error}<p role="alert">{form.error}</p>{/if}
    <button>Sign up</button>
</form>