# BFHL Assignment – Node.js APIs

This project implements the required REST APIs:

- `POST /bfhl`
- `GET /health`

with Google Gemini AI integration and environment-based configuration.

## Tech Stack

- Node.js
- Express
- Google Gemini (`@google/generative-ai`)
- `dotenv` for environment variables

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create an `.env` file from `.env.example`:

```bash
cp .env.example .env
```

3. Edit `.env` and set:

- `OFFICIAL_EMAIL` – your Chitkara email
- `GEMINI_API_KEY` – Google Gemini API key from https://aistudio.google.com
- (Optional) `PORT` – server port (default 3000)

## Run Locally

```bash
npm start
```

- Health check: `GET http://localhost:3000/health`
- Main API: `POST http://localhost:3000/bfhl`

### Request Examples

- Fibonacci:

```json
{
  "fibonacci": 7
}
```

- Prime:

```json
{
  "prime": [2, 4, 7, 9, 11]
}
```

- LCM:

```json
{
  "lcm": [12, 18, 24]
}
```

- HCF:

```json
{
  "hcf": [24, 36, 60]
}
```

- AI:

```json
{
  "AI": "What is the capital city of Maharashtra?"
}
```

All successful responses follow:

```json
{
  "is_success": true,
  "official_email": "YOUR CHITKARA EMAIL",
  "data": ...
}
```

Errors return an appropriate HTTP status code and:

```json
{
  "is_success": false,
  "official_email": "YOUR CHITKARA EMAIL",
  "error": "Error description"
}
```

## Deployment Notes

You can deploy this repository to any Node-friendly platform such as Vercel, Railway, or Render.

### Vercel

1. Push this code to a **public GitHub repository**.
2. In Vercel: **New Project → Import Git Repository**.
3. Set **Framework Preset** to **Node.js** or **Other**.
4. Set environment variables in **Settings → Environment Variables**:
   - `OFFICIAL_EMAIL`
   - `GEMINI_API_KEY`
   - `PORT` (optional; many platforms inject their own port variable)
5. Build & Start commands (defaults):
   - Build command: `npm install`
   - Start command: `npm start`
6. Deploy and use the generated public URL.

### Railway / Render

- Create a **new service** from your GitHub repository.
- Set the same environment variables (`OFFICIAL_EMAIL`, `GEMINI_API_KEY`).
- Use `npm install` as the build command and `npm start` as the start command.
- After deployment, note the public URL, e.g.:
  - `https://your-app.onrender.com/health`
  - `https://your-app.onrender.com/bfhl`

### ngrok (Optional for Local Testing)

With the server running locally:

```bash
ngrok http 3000
```

Use the forwarded URL from ngrok for temporary public access.

---

Update this README with your **GitHub repository URL** and **deployed API base URL(s)** once you deploy.
