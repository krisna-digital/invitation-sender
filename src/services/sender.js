import { callFunction } from './api.js';
const KEY = 'kd.sender.session';
// Hanya token sesi berumur pendek yang disimpan (per tab); access token tidak disimpan.
export const getSession = () => sessionStorage.getItem(KEY);
export const logout = () => sessionStorage.removeItem(KEY);
export async function login(token) {
  const d = await callFunction('validate-sender-token', { token: token.trim() });
  sessionStorage.setItem(KEY, d.session);
  return d.invitations;
}
export async function loadInvitations() {
  const session = getSession();
  try { return (await callFunction('sender-get-invitations', { session })).invitations; }
  catch (e) { if (e.status === 401) logout(); throw e; }
}
export const validateSession = () => callFunction('sender-validate-session', { session: getSession() });
