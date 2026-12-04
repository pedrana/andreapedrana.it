// One-time Strava authorisation: gets a refresh token and saves it in .env.
// Needs STRAVA_CLIENT_ID and STRAVA_CLIENT_SECRET in .env, and "localhost" as
// Authorization Callback Domain in https://www.strava.com/settings/api
//
//   node --env-file=.env scripts/strava-auth.mjs

import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const { STRAVA_CLIENT_ID: id, STRAVA_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) {
  console.error('Set STRAVA_CLIENT_ID and STRAVA_CLIENT_SECRET in .env first.');
  process.exit(1);
}

const port = 8765;
const redirect = `http://localhost:${port}/callback`;
const authUrl =
  'https://www.strava.com/oauth/authorize?' +
  new URLSearchParams({
    client_id: id,
    response_type: 'code',
    redirect_uri: redirect,
    approval_prompt: 'force',
    scope: 'read',
  });

const server = createServer(async (req, res) => {
  const url = new URL(req.url, redirect);
  if (url.pathname !== '/callback') return res.writeHead(404).end();

  const code = url.searchParams.get('code');
  if (!code) {
    res.end('Authorisation denied: ' + url.searchParams.get('error'));
    return server.close();
  }

  const r = await fetch('https://www.strava.com/oauth/token', {
    method: 'POST',
    body: new URLSearchParams({
      client_id: id,
      client_secret: secret,
      code,
      grant_type: 'authorization_code',
    }),
  });
  const data = await r.json();
  if (!r.ok) {
    console.error('Token exchange failed:', data);
    res.end('Token exchange failed, see the terminal.');
    return server.close();
  }

  const env = existsSync('.env') ? readFileSync('.env', 'utf8') : '';
  const line = `STRAVA_REFRESH_TOKEN=${data.refresh_token}`;
  const next = /^STRAVA_REFRESH_TOKEN=.*$/m.test(env)
    ? env.replace(/^STRAVA_REFRESH_TOKEN=.*$/m, line)
    : env.replace(/\n?$/, '\n') + line + '\n';
  writeFileSync('.env', next);

  console.log(`Authorised as ${data.athlete?.firstname ?? 'athlete'}, scope: ${url.searchParams.get('scope')}`);
  console.log('Refresh token saved in .env');
  res.end('Done, you can close this tab.');
  server.close();
});

server.listen(port, () => {
  console.log('Open this URL in the browser and authorise:\n\n' + authUrl + '\n');
});
