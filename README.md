# จดเงิน

A personal app for recording income, expenses, and installment payments. It is a PWA hosted on GitHub Pages, and the data is stored in Firebase Firestore.

- **Open on iPhone:** In Safari, open https://arliw317.github.io/jod_money/, tap Share, then tap "Add to Home Screen".
- **Login:** The first time you use the app on a device, log in with the email and password of the Firebase user. Then set a 4-digit PIN for that device.
- **Offline:** You can record entries without an internet connection. They are stored on the device and sync to the cloud automatically once the connection is back.

## Files
| File | Purpose |
|---|---|
| `index.html`, `app.css`, `app.js` | User interface |
| `db.js` | Connects to Firebase (Auth + Firestore with an offline cache) |
| `sw.js`, `manifest.webmanifest`, `icons/` | Makes the site work as a PWA and load offline |
| `firestore.rules` | Security rules. Copy them into Firebase Console → Firestore → Rules |

## Data structure (Firestore)
`users/{uid}/` contains:
- `cats`: categories (`type` is `exp` or `inc`)
- `wals`: wallets (`kind` is `cash`, `bank`, or `card`)
- `tx`: transactions (`type` is `exp`, `inc`, or `xfer`)
- `inst`: installment plans. The app works out each monthly payment itself; the payments are not stored as transactions.

## Publishing an update
After editing the files, change `CACHE` in `sw.js` to a new version (for example `jod-v2`), then commit and push to the `main` branch.
