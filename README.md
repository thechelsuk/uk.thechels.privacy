# uk.thechels.privacy

The privacy policy for every thechelsuk app and extension, at [privacy.thechels.uk](https://privacy.thechels.uk).
Plain HTML and CSS on GitHub Pages, in one page, with no build step.

- `index.html`: the whole policy: what applies to every app, the list of apps, then a section for each one
- `styles.css`: the only stylesheet
- `theme.js`: the light and dark switcher in the header. It keeps the choice in the browser's local storage
- `fonts/`: the thechelsuk typeface, from `uk.thechels`
- `images/`: the app icons, the avatar in the header, the site icon and the share image

Link to it as [privacy.thechels.uk](https://privacy.thechels.uk/) from every app, site and App Store listing, never to an
app's own section. Jumping to a section skips the part at the top that applies to every app.

## Changing the policy

1. Check the app's code first. The policy must match what the app does.
2. Edit the app's section in `index.html`, and its line in the list of apps and `llms.txt` if the summary changes.
3. Change the date in `index.html` (the text and the `datetime` attribute), `sitemap.xml` and `.well-known/privacy.txt`.
4. Commit it as a release (see [Releasing](#releasing)).
5. Check the app's App Privacy answers in App Store Connect and its `docs/app-listing.md` still agree.

## Releasing

Every push to `main` publishes the site. To record a version too, start the commit's first line with `release(minor):`
for a change to the policy, or `release(patch):` for a small fix. The Release workflow then tags it and writes the
notes. The policy links to the list, so release every change to what an app stores or sends.

## Adding an app

Copy the section closest to it, add its icon to `images/`, then add it to the list of apps and `llms.txt`.
Add its App Store link once the app is live.

## Preview

```sh
python3 -m http.server 4010
```

Then open `http://localhost:4010`.

## Licence

[MIT](LICENSE)
