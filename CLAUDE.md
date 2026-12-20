# Legal

Imprint and privacy policy for all of the owner's projects. See README.md for structure and setup.

- Never write the operator's personal data (name, address, email, phone) into any file of the repository, test or fixture. It comes only from `OPERATOR_*` environment variables (`plugins/operator.ts`); tests use the placeholders.
- The operator's details stay encoded until the visitor presses the reveal button (`OperatorDetails.vue`). Do not render them anywhere else or decode them on load.
- Page paths in `src/router/paths.ts` are linked from other projects: do not rename them.
- Project ids in `src/content/projects.ts` are anchors other projects link to: do not rename them.
- Every text exists in English and German (`src/i18n/locales`). Keep both in step; the tests check service texts.
- The privacy texts describe what the projects really do. When a project's data processing changes, update its services here and `updated` in `src/content/site.ts`.
- Code style follows Dynamic Sheets: Vue 3 `<script setup>` with TypeScript, scoped SCSS with the tokens in `src/assets/styles`, Prettier with print width 160.
