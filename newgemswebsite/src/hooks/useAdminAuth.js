import { useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

const signedOut = { loading: false, authorized: false, email: '', userId: '' };

// Validate the account against the protected database allowlist, never
// against a username/password stored in the website or a browser flag.
export function useAdminAuth(showToast) {
  const [state, setState] = useState({ ...signedOut, loading: Boolean(supabase) });
  const generation = useRef(0);

  useEffect(() => {
    // The legacy flag is not a source of authentication.
    try { sessionStorage.removeItem('GEMS_ADMIN_AUTH'); } catch { /* storage unavailable */ }
    if (!supabase) return;

    let active = true;
    let timer;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      clearTimeout(timer);
      const request = ++generation.current;
      if (!session?.user) {
        if (active) setState(signedOut);
        return;
      }

      const userId = session.user.id;
      const email = session.user.email || '';
      setState(previous => previous.userId === userId && previous.authorized
        ? previous
        : { loading: true, authorized: false, email: '', userId });

      // Supabase auth callbacks must not await database calls inside the
      // callback itself. Defer the role check until after it returns.
      timer = setTimeout(async () => {
        try {
          const { data, error } = await supabase.rpc('gems_is_admin');
          if (!active || request !== generation.current) return;
          if (error || data !== true) {
            setState(signedOut);
            return;
          }
          setState({ loading: false, authorized: true, email, userId });
        } catch {
          if (active && request === generation.current) setState(signedOut);
        }
      }, 0);
    });

    return () => {
      active = false;
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, []);

  const adminLogin = async (email, password) => {
    if (!supabase) return { success: false, error: 'Admin service is unavailable. Please contact the site administrator.' };
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error || !data.session) {
        return { success: false, error: 'Unable to sign in. Please verify your email and password.' };
      }

      const role = await supabase.rpc('gems_is_admin');
      if (role.error || role.data !== true) {
        generation.current++;
        setState(signedOut);
        await supabase.auth.signOut({ scope: 'local' });
        return {
          success: false,
          error: role.error ? 'Unable to verify administrator access. Please try again.' : 'This account does not have administrator access.',
        };
      }
      showToast('Welcome to the Admin Portal!', 'success');
      return { success: true };
    } catch {
      generation.current++;
      setState(signedOut);
      try { await supabase.auth.signOut({ scope: 'local' }); } catch { /* fail closed */ }
      return { success: false, error: 'Unable to sign in. Please check your connection and try again.' };
    }
  };

  const adminLogout = async () => {
    generation.current++;
    setState(signedOut);
    if (!supabase) return true;
    try {
      const { error } = await supabase.auth.signOut({ scope: 'local' });
      if (error) throw error;
      showToast('Logged out successfully.', 'info');
      return true;
    } catch {
      showToast('Sign-out could not be confirmed. Please close the browser session and try again.', 'error');
      return false;
    }
  };

  const updateAdminCredentials = async (password) => {
    if (!supabase || !state.authorized) {
      showToast('Please sign in as an authorized administrator.', 'error');
      return false;
    }
    if (typeof password !== 'string' || password.length < 12) {
      showToast('Choose a password of at least 12 characters.', 'error');
      return false;
    }
    try {
      const { data: allowed, error: roleError } = await supabase.rpc('gems_is_admin');
      if (roleError || allowed !== true) {
        generation.current++;
        setState(signedOut);
        showToast('Administrator access could not be verified.', 'error');
        return false;
      }
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        showToast('Password update failed. You may need to sign in again first.', 'error');
        return false;
      }
      showToast('Admin password updated successfully.');
      return true;
    } catch {
      showToast('Password could not be updated. Please try again.', 'error');
      return false;
    }
  };

  return {
    isAdminAuthenticated: state.authorized,
    authLoading: state.loading,
    adminEmail: state.email,
    adminLogin,
    adminLogout,
    updateAdminCredentials,
  };
}
