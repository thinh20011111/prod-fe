This repository is a React (create-react-app) frontend for EMSO social platform. The note below contains targeted, actionable guidance for an AI coding agent to be immediately productive in this codebase.

1) Big-picture architecture
- SPA built with React + TypeScript (React 17). Entry: `src/index.tsx` -> `src/App/App.tsx` -> `src/routes`.
- State: Redux + redux-saga. Sagas live under `src/store/saga/*` (e.g., `login.ts`).
- API layer: `src/apis/*.ts` centralizes HTTP logic. `apis.ts` wraps GET/POST/PATCH/PUT/DELETE and enforces Authorization header with `USER_TOKEN` from `src/util/config.ts`.
- Auth: OAuth token endpoint used directly for username/password login in `src/apis/socialAuth.api.ts` (POST to `${BASE_ROOT}/oauth/token`). Google login uses `@react-oauth/google` in `src/pages/Login/FormSignIn.tsx` and then exchanges the Google token via `src/apis/user.api.ts::signInGoogle`.
- Deployment: Built with `react-scripts build` and commonly run inside Docker (see `Dockerfile`). Build selects env file via `env-cmd -f ${ENV_FILE}`.

2) Environment / build conventions (critical)
- Runtime config is read from env files (`.env.production`, `.env.staging`, `.env.test`, etc.). Production variables use the `REACT_APP_PRO_*` prefix and the app reads those in `src/util/config.ts`.
- Build scripts in `package.json` use `env-cmd` to load the chosen env file. Example commands:
  - Start locally with production env: `npm run start:production` (loads `.env.production`).
  - Build for production: `npm run build:production` (invokes `env-cmd -f .env.production npx react-scripts build`).
- Docker builds pass an `ENV_FILE` arg to select `.env.*` during the image build. The Dockerfile runs `npx env-cmd -f ${ENV_FILE} npx react-scripts build`.

3) Auth flow specifics and common pitfalls (important for debugging login failures)
- Username/password login: `src/apis/socialAuth.api.ts::socialLoginApi` sends JSON body with fields: `username`, `password`, `grant_type: 'password'`, `client_id: process.env.REACT_APP_PRO_CLIENT_ID`, `client_secret: process.env.REACT_APP_PRO_CLIENT_SECRET`, `scope: 'write read follow'` to `${BASE_ROOT}/oauth/token`.
  - The client id/secret are injected at build time from `.env.*`. Ensure the CI/CD pipeline selects the right `.env` file or sets these env vars during build.
  - The API expects exact client_id/client_secret and may reject requests with `invalid_grant` if credentials mismatch, expired, or if the grant type is not allowed for the client.
- Google login: `@react-oauth/google` implicit flow is used in `FormSignIn.tsx` (`flow: 'implicit'`) and then server-side exchange is done via `user.api::signInGoogle` (POST to `BASE_ROOT/api/v1/authorization`). Ensure the Google client ID in env (`REACT_APP_CLIENT_ID`) matches the OAuth config and allowed origins/redirect URIs.

4) CI/CD / build-time differences to watch for (likely causes for "invalid_grant" on CI)
- Builds inside CI (GitLab runner) or Docker use the Dockerfile `ENV_FILE` build-arg or `npm run build:production`. If the CI does not provide `.env.production` or the build uses a different env file, `process.env.REACT_APP_PRO_CLIENT_ID`/`SECRET` may be missing or wrong in the compiled bundle.
- At runtime the compiled app contains the values baked in at build time (create-react-app). Running the built image locally with a different runtime environment does not change those values.
- The server (auth) may also validate the request's Origin/Referer. The curl you posted uses Origin: `https://emso.vn` — ensure the client ID and redirect/origin registered on the auth server include the production host used by the CI/deployment.

5) Where to look when debugging auth failures
- Check `src/apis/socialAuth.api.ts` to confirm the request shape and which env vars are used.
- Confirm `.env.production` (or whichever env was used in CI) contains correct `REACT_APP_PRO_CLIENT_ID` and `REACT_APP_PRO_CLIENT_SECRET` (this repo has those values in `.env.production`).
- Inspect CI/Docker build logs to confirm the `ENV_FILE` used and whether `.env.production` was present/loaded. In Dockerfile the default `ENV_FILE` arg is `.env.test` unless overridden.
- If using GitLab CI, ensure the pipeline passes the correct build args or has the env file available to the runner. Also check whether the CI replaces env file values or uses masked variables.

6) Project-specific conventions and patterns
- `src/util/config.ts` centralizes BASE_ROOT and runtime tokens; it uses `REACT_APP_PRO_*` prefixed env vars for production.
- API helper functions in `src/apis/apis.ts` always attach Authorization: `Bearer ${USER_TOKEN}` using a module-level `USER_TOKEN` variable that is set from localStorage on app load. Many components call `updateTokenUser(token)` after login to update that variable.
- Video upload uses a separate token flow (`socialTokenVideo`) — token lifecycle is managed in `src/apis/apis.ts::fetchVideoApi` (it will re-request token on 400/401).

7) Examples (concrete snippets)
- Login POST body (from `socialAuth.api.ts`):

  {
    username: '<email>',
    password: '<password>',
    grant_type: 'password',
    client_id: process.env.REACT_APP_PRO_CLIENT_ID,
    client_secret: process.env.REACT_APP_PRO_CLIENT_SECRET,
    scope: 'write read follow'
  }

- Build for production (CI-friendly):

  - Ensure `.env.production` is present or set CI vars REACT_APP_PRO_CLIENT_ID/SECRET, then run:

    npm run build:production


8) Quick checklist for maintainers/agents
- If "invalid_grant" appears only on CI-built deployments:
  - Verify the env file used during build contains the correct PRO client id/secret.
  - Verify the Dockerfile/CI passes ARG ENV_FILE=.env.production when building.
  - Check that the auth server allows the app origin used by the deployed site.
- If Google login shows "access blocked" or runtime errors:
  - Confirm `REACT_APP_CLIENT_ID` in `.env.production` matches the Google Cloud console OAuth client.
  - Confirm the site origin (e.g., https://emso.vn) is registered as an allowed origin/URI.

Files worth opening first: `src/apis/socialAuth.api.ts`, `src/util/config.ts`, `src/pages/Login/FormSignIn.tsx`, `Dockerfile`, `.env.production`, `package.json` (scripts).

If you'd like, I can: (A) merge this into an existing `.github/copilot-instructions.md` if you provide it; (B) open the CI pipeline or Docker build logs to confirm which env file was used; or (C) draft a short troubleshooting checklist focused on the OAuth `invalid_grant` error with exact commands to reproduce the failing request using the built app.