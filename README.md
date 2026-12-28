# Daymark

A small installable PWA for personal tasks and workout tracking. Firebase Authentication supports email and Google sign-in; Realtime Database stores each account's data separately. The app also keeps a local copy for offline access.

## Run locally

Install dependencies and start Vite:

```sh
npm install
npm run dev
```

Open the local address Vite prints. To create the static production build, run `npm run build`; the deployable files are written to `dist/`.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys `dist/` whenever `main` is updated. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. After pushing a change to `main`, check the Actions tab for the deployment result.

## Firebase setup

Enable Email/Password and Google under Firebase Authentication → Sign-in method. Create a Realtime Database and deploy the rules in `database.rules.json` with `firebase deploy --only database --project daymark-bd61d`. Add the local and deployed hostnames under Authentication → Settings → Authorized domains.
