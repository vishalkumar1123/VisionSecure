# VisionSecure public AI assistant setup

The website assistant always provides deterministic service guidance. OpenAI is an optional server-side enhancement and is disabled by default until a rotated key is configured and tested.

## Safe activation

1. Revoke every OpenAI key that has appeared in chat, screenshots, logs or shared files.
2. Create a new project key in the intended VisionSecure OpenAI project. Do not paste it into source control, a browser field or a coding prompt.
3. Add the new value to the server environment as `OPENAI_API_KEY`.
4. Set `OPENAI_MODEL` to a model available to that project that supports the Responses API and structured outputs.
5. Keep `VISIONSECURE_AI_INTEGRATION_NAME=VisionSecureTech`.
6. Set `VISIONSECURE_PUBLIC_AI_ENABLED=true` only after the admin integration test succeeds.
7. Restart local development or redeploy the reviewed branch so server environment changes take effect.

For Vercel, add these values in the project environment settings. Never prefix a secret with `NEXT_PUBLIC_`.

## Behaviour and safeguards

- `POST /api/assistant` is the only public model endpoint.
- The browser never receives the OpenAI key.
- Requests and responses are not stored by the Responses API (`store: false`).
- Visitor email addresses, phone numbers and key-shaped secrets are redacted before provider input.
- Request body, message, history, output and provider time are bounded.
- Per-IP and global rate limits protect provider usage.
- The assistant is grounded in the 13 published service records and verified business contact facts.
- Prices, discounts, free visits, confirmed appointments, warranties, certifications, reviews, response times and unsupported service areas must not be invented.
- A lead is created only when the visitor explicitly completes and submits the enquiry form.
- Missing credentials, provider failure, timeout or invalid model output falls back to local service guidance.

## Tracking identifier

The repository and OpenAI Responses SDK do not define a separate `key_...` tracking identifier for this integration. Do not place an unknown identifier in client code or OpenAI configuration. Confirm its issuing provider and purpose before adding a server-only variable.

## Review checks

```powershell
npm run lint
npx tsc --noEmit --incremental false
node --test tests\public-assistant.test.cjs tests\public-assistant-route.test.cjs
npx playwright test "tests/homepage-performance-ui.spec.cjs" --reporter=line
npm run build -- --webpack
```

The browser tests mock both assistant and lead endpoints; they do not spend provider credits or create production leads.
