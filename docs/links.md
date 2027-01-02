# Link capture

Save a note containing an HTTP or HTTPS URL. Check that the original text and first recognised host appear offline. Open the link in the browser or request a preview for a supported HTTPS site. Search by the extracted title. Reopen the app to verify the cached result. Edit the note or delete it to clear the preview.

If a page is unavailable, retry without saving a second note. Test with synthetic responses. Saving, listing and searching must not fetch a URL.

## Network and privacy

The domain label opens the first recognised web URL. Links require an explicit HTTP or HTTPS scheme. URLs with embedded credentials stay plain text. The original note is always visible.

**Load preview from site** requests the URL directly from the device, including query parameters. The site can see the request and IP address. Avoid previewing sensitive or one-time links. The app requests credential omission and rejects redirects, non-HTML responses, literal IPs, common local hostnames and custom ports. These address checks do not verify DNS resolution. The preview client is for on-device use only.

The app parses up to 256 KiB as UTF-8 with an eight-second request timeout. Open Graph takes precedence over Twitter metadata and HTML defaults. It never executes page scripts. Sites requiring login, JavaScript or redirects may have no preview. **Show image** makes a separate request to the displayed image host, which can differ from the page host.

## Local storage

SQLite stores the title, description and optional image URL separately in link_previews. Image bytes are not stored in the database. Text fields participate in local search. Reopening the list reads cached metadata without contacting the website. Existing databases gain the table and cleanup triggers on startup. Saving an edit invalidates the cache even when the URL stays the same.

## Checks

Run pnpm test with Node 24. Network fixtures are synthetic. Verify native behaviour separately on iOS and Android using a public test page you control. Check offline capture, opt-in requests, thumbnail errors, editing during loading, and reopening without connectivity.
