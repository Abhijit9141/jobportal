# Express Server

Simple Node.js + Express server scaffold.

## Setup (PowerShell)

```powershell
cd "c:\Users\Abhijit Jadhav\OneDrive - SMILE AUTOMATION PVT. LTD\Desktop\Server"
npm install
# For development with auto-reload:
npm run dev
# Or to start normally:
npm start
```

## Endpoints

- `GET /` -> JSON welcome message
- `GET /health` -> returns plain `OK`
- `POST /echo` -> echoes JSON body back as `{ youSent: <body> }`

## Notes

- Requires Node.js 14+.
- The `package.json` lists `express`, `cors`, and `nodemon` (dev).
