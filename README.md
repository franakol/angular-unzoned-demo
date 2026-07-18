# Angular, Unzoned — Demo Repo

Companion code for the talk **"Angular, Unzoned: Building Modern, Signal-First Apps in Angular v22"**
(Francis Akol, Google I/O Extended Kigali 2026) and its follow-up article.

One small task-list app, rebuilt five times, staged across git branches so nothing had to be
typed live on stage:

| Branch | Stage |
|---|---|
| `main` | Classic Angular — NgModules, Zone.js, RxJS-driven forms |
| `01-signals` | Signals + standalone components + new `@if`/`@for`/`@switch` control flow |
| `02-resource` | `httpResource()` + `linkedSignal()` replace manual subscriptions |
| `03-signal-forms` | Signal Forms replace `FormBuilder` / `ReactiveFormsModule` |
| `04-zoneless` | Zone.js removed entirely via `provideZonelessChangeDetection()` |

Check out any branch and `git diff` against the previous one to see exactly what changed at
each step:

```bash
git diff main..01-signals
git diff 01-signals..02-resource
git diff 02-resource..03-signal-forms
git diff 03-signal-forms..04-zoneless
```

## Running it

Each branch is a self-contained Angular CLI workspace with a tiny mock API (`db.json`, served
by `json-server`).

```bash
npm install
npm run api      # serves db.json on http://localhost:3000
npm start        # ng serve, in a second terminal
```

## A note on accuracy

This repo was reconstructed from the talk and its companion article rather than recovered from
the original session (the original demo repo lived in a different account and wasn't
retrievable). The Zone.js/RxJS/NgModule stages (`main`, `01-signals`, `02-resource`) use
long-stable Angular APIs and should run as-is after `npm install`. The `03-signal-forms` branch
models the Signal Forms API that went stable in Angular v22 (June 2026) — after this assistant's
reliable knowledge cutoff — so the exact import path/directive name (`@angular/forms/signals`,
`[formField]`) follows the article's own snippets and should be checked against the current
angular.dev docs before you rely on it in production. Everything else follows the article
closely and uses stable, well-documented APIs.

## License

MIT — see [LICENSE](./LICENSE). Use it, fork it, present it at your own meetup.
