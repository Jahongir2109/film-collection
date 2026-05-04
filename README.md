# Film Collection

Small movie catalog app for the [Rolling Scopes School Angular intro task](https://github.com/rolling-scopes-school/tasks/blob/master/angular/tasks/angular-intro-task/README.md): standalone components, the Angular Router, a custom autofocus directive, a duration pipe, and **signals** for reactive state (no RxJS in application code).

## Requirements

- Angular 20+, strict TypeScript, standalone APIs
- Mock data: `src/app/data/films.data.ts` (12 films, same set as the official `films.json`)
- Run locally: `npm start` then open `http://localhost:4200/`

## Scripts

| Command     | Action                |
| ----------- | --------------------- |
| `npm start` | Dev server (`ng serve`) |
| `npm run build` | Production build  |

## Author

Update the footer (`src/app/components/footer/footer.component.ts`) and GitHub link with your own name and repository URL before submitting.

## Production build note

`angular.json` disables `inlineCritical` CSS in production to avoid a [beasties / Node 22](https://github.com/angular/angular-cli) tooling issue on some environments. You can try turning it back on if your local build works with it.
