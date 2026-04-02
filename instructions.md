
# Fetemi Content Automation — Antigravity Instructions

## Stack
- React + TypeScript
- Tailwind CSS (utility classes only, no custom CSS files)
- No backend — all logic is handled by n8n via webhooks
- UUID generation via `crypto.randomUUID()`
- Date/time picker via native HTML `<input type="datetime-local" />`
- No UI component libraries (no shadcn, no MUI) — build components from scratch

## Webhook endpoints (replace with real URLs before deploy)
- Submit idea / URL: `POST https://your-n8n-instance.com/webhook/submit`
- Regenerate drafts: `POST https://your-n8n-instance.com/webhook/regenerate`
- Confirm selected draft: `POST https://your-n8n-instance.com/webhook/select-draft`
- Publish now: `POST https://your-n8n-instance.com/webhook/publish`
- Schedule: `POST https://your-n8n-instance.com/webhook/schedule`
- Get history: `GET https://your-n8n-instance.com/webhook/history?sessionId=`

## Session management
- On every new submission, generate a UUID: `const sessionId = crypto.randomUUID()`
- Attach `sessionId` to every subsequent webhook call for that session
- Persist sessionId + submission history to localStorage under the key `fetemi_sessions`

## Rules
- Never mock webhook responses in production code — show a loading state and wait for real responses
- During development, use clearly labelled mock data wrapped in a `DEV_MODE` flag at the top of the file
- Never auto-publish without an explicit user action (button click)
- All API calls must have error handling — show an inline error message, never a silent failure
- Do not add animations or transitions beyond a simple opacity fade on view changes
- Do not use `any` type in TypeScript

## Design rules (see STYLING section below)
- Follow the minimal styling spec exactly — do not introduce colours, shadows, or decorative elements not listed there