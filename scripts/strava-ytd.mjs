// Updates src/data/strava.json with this year's running km from the Strava API.
// Uses /athletes/{id}/stats ytd_run_totals: needs only the "read" scope and
// counts only activities visible to "Everyone". Reads totals only: no GPS.
//
// Never fails the build: if credentials are missing or Strava does not answer,
// it leaves the file as it is and the site shows the last saved value.
//
//   local: npm run strava   (credentials from .env)
//   CI:    env STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, STRAVA_REFRESH_TOKEN

import { writeFileSync } from 'node:fs';

const file = new URL('../src/data/strava.json', import.meta.url);
const ci = !!process.env.GITHUB_ACTIONS;
const warn = (msg) => console.log(ci ? `::warning::${msg}` : `Warning: ${msg}`);

async function main() {
  const { STRAVA_CLIENT_ID: id, STRAVA_CLIENT_SECRET: secret, STRAVA_REFRESH_TOKEN: refresh } = process.env;
  if (!id || !secret || !refresh) {
    warn('Strava credentials not set, keeping the saved km.');
    return;
  }

  const tokenRes = await fetch('https://www.strava.com/oauth/token', {
    method: 'POST',
    body: new URLSearchParams({
      client_id: id,
      client_secret: secret,
      refresh_token: refresh,
      grant_type: 'refresh_token',
    }),
  });
  const tokens = await tokenRes.json();
  if (!tokenRes.ok) throw new Error(`token refresh: ${tokenRes.status} ${JSON.stringify(tokens)}`);
  if (tokens.refresh_token !== refresh) {
    warn('Strava issued a new refresh token: update STRAVA_REFRESH_TOKEN (secret and .env).');
    if (!ci) console.log(`New refresh token: ${tokens.refresh_token}`);
  }

  const get = async (path) => {
    const r = await fetch(`https://www.strava.com/api/v3${path}`, {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });
    const body = await r.json();
    if (!r.ok) throw new Error(`${path}: ${r.status} ${JSON.stringify(body)}`);
    return body;
  };

  const athlete = await get('/athlete');
  const stats = await get(`/athletes/${athlete.id}/stats`);
  const now = new Date();
  const data = {
    year: now.getFullYear(),
    km: Math.round(stats.ytd_run_totals.distance / 1000),
    runs: stats.ytd_run_totals.count,
    updated: now.toISOString().slice(0, 10),
  };
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
  console.log(`Strava: ${data.km} km in ${data.runs} runs, ${data.year}`);
}

try {
  await main();
} catch (err) {
  warn(`Strava update failed, keeping the saved km. ${err.message}`);
}
