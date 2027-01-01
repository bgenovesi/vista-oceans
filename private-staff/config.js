/* Vista Private Staff — runtime configuration (edit after build without rebuilding).
 * intakeUrl: paste a Google Apps Script Web App /exec URL to receive submissions.
 * Leave blank ("") for preview mode: submissions are saved in this browser only,
 * with download + copy receipt so nothing is ever claimed sent when it was not.
 * intakeMode: "iframe" (same hidden-iframe method as vista.genovesi.us/employment.html) or "fetch".
 */
window.VISTA_PRIVATE_CONFIG = {
  intakeUrl: "",
  intakeMode: "iframe",
  contactEmail: "bennett@genovesi.us",
  vistaMainUrl: "https://vista.genovesi.us",
  vistaVenueJobsUrl: "https://vista.genovesi.us/employment.html"
};
