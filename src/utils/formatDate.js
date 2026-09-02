// Locale-aware date formatting with a safe fallback — Hermes' bundled ICU
// data doesn't always cover every locale (ur-PK / ar-SA / ps-AF), so a
// throw there shouldn't take the screen down with it.
export function formatDate(date, locale, options = { year: 'numeric', month: 'long', day: 'numeric' }) {
  const d = date instanceof Date ? date : new Date(date);
  try {
    return d.toLocaleDateString(locale, options);
  } catch (e) {
    try {
      return d.toLocaleDateString('en-US', options);
    } catch (e2) {
      return d.toDateString();
    }
  }
}
