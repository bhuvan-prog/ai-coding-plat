# CodeAI API and web client

Use Node 22.12+ and Docker Compose v2. From backend, copy .env.example to .env. Generate separate random values for SECRET_KEY, JWT_SECRET_KEY and MYSQL_PASSWORD with openssl rand -hex 32 for each. Keep the file private.

- Set OPENROUTER_API_KEY for coaching, interviews and résumé analysis. AI_MODEL selects a supported model. Disclose third-party processing to users before enabling uploads.
- Set JUDGE0_URL to a trusted, separately isolated Judge0 CE API supporting wait=true and language IDs 71, 63, 54 and 62. Set JUDGE0_TOKEN if required. Enforce network isolation, output and CPU limits on the runner. Requests fail with 503 without a provider.
- For existing databases, back up first and provision the application user with access to the existing schema. Compose only initializes credentials on a fresh volume. Check ownership of legacy reports before migrating. Retire shared report paths.

```sh
docker compose up -d --build
docker compose exec flask-app flask --app run seed
cd ../frontend
npm ci
npm run dev
```

Visit http://localhost:5173 and register. The seed command adds three practice problems and can be repeated. Grant admin role through a trusted database administrator for authoring. Contest dates use UTC. Problems require 1–10 test cases with input and expected_output strings. Examples are visible, so use these contests for practice only.

## Release checks

Run npm run build in frontend. In backend use Python 3.12, install requirements.txt and run python -m unittest discover -s tests. Serve frontend/dist over HTTPS with SPA fallback to index.html and proxy /api to loopback port 5000 with a 180 second timeout. Set WEB_ORIGIN to the exact public origin. Keep MySQL and Redis private. Apply rate limits at the proxy and monitor provider costs. Verify /health and exercise registration, four runtimes, contests, AI, PDF downloads and cross-account isolation in staging. Configure backups, report retention and schema migrations before launch.
