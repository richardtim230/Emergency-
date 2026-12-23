# SafeLife — unified safety platform

## Pages
- `index.html` — safety dashboard
- `journey.html` — live map and journey tracking
- `sos.html` — press-and-hold SOS flow
- `alert.html` — active alert status
- `contacts.html` — trusted-contact management
- `emergency-profile.html` — emergency and medical profile
- `history.html` — safety activity timeline
- `offline.html` — offline readiness
- `settings.html` — profile, preferences and app settings
- `notifications.html`, `privacy.html`, `terms.html`, `help.html` — supporting pages

## Run
Extract the ZIP and serve the folder using any static web server (for example, `python -m http.server 8080`). Open `index.html` through that server. The pages use relative links and share data through browser local storage.

## Demo and live backend
The package works in local/demo mode by default. SOS actions, preferences, contacts and history are simulated/stored in the current browser; this package is not connected to an emergency dispatch centre. The map uses browser geolocation and public OpenStreetMap services where available. In demo mode, SOS confirmation is simulated and must not be treated as a real emergency alert.

To enable API mode, add this tag to `sos.html`, `journey.html` and `settings.html` after the viewport meta tag:

```html
<meta name="safelife-api" content="/api">
```

Then configure each page's `CONFIG.apiBase` and implement the documented endpoint contracts in its `CONFIG.endpoints`. A real deployment must use HTTPS, authenticated APIs, server-side contact/alert persistence, rate limiting, audit logging, and tested emergency-notification delivery. Browser-only storage is not a substitute for a production backend.
