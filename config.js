// The Apps Script web app's /exec URL. The page adds ?format=json and reads the
// latest numbers from it every 5 minutes. If this is empty or unreachable, the
// page falls back to the data.json snapshot bundled with the site.
window.BF_DATA_URL = '';
