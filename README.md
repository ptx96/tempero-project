# Tempĕro

Showcase website for Giovanna Calderoni. Built with Astro and Tailwind CSS, deployed on Netlify.

## Development

All tooling runs in the VS Code Dev Container (`.devcontainer/`). Open the folder in VS Code and choose "Reopen in Container", then:

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # type check
npm run build    # production build in dist/
```

Set `SITE_URL` (see `.env.example`) to generate the sitemap and canonical URLs. On Netlify it falls back to the built-in `URL` variable.

## Pubblicazione del design v83

La home usa la v83 in produzione e nelle anteprime. Il server di sviluppo e le anteprime Netlify aggiungono `noindex`.

Il modulo usa Netlify Forms (`contact`). In locale indica che il messaggio non è stato inviato. Restano da verificare su Netlify le notifiche all'indirizzo di Giovanna e da confermare l'informativa, i link social e le tre tracce SoundCloud, il dominio e i metadati di condivisione (descrizione ed eventuale immagine Open Graph).

## To do

- Write and review the English, French and Spanish translations, then add them to `dictionaries` in `src/i18n/index.ts`.
- Add a privacy policy page and link it from the contact form (data controller details needed).
- Provide a social sharing image (Open Graph).
- Set the final domain in `SITE_URL` or on Netlify, so the sitemap and canonical URLs are generated.
- Add a contact email or other contact details besides Instagram and SoundCloud.
- Test the contact form on the deployed Netlify site.
- Test mobile and tablet layouts, keyboard navigation, contrast, screen readers and all display preferences.
- Decide on the license scope for texts and images (the MIT license currently covers the whole repository).

## License

[MIT](LICENSE)
