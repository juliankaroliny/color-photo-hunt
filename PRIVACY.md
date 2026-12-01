# Privacy: how the link works

A hunt link looks like this:

```
https://juliankaroliny.github.io/color-photo-hunt/#v1.eyJ0IjoiU3VuZGF5IHdhbGsiLCJwIjpbWyJBbm5hIiwidGVhbCIsImhhcmQiXSxbIkJlbiIsInJlZCIsIm1lZGl1bSJdXX0
```

Everything after the `#` is the hunt. It's just a small piece of JSON, encoded as [base64url](https://en.wikipedia.org/wiki/Base64#URL_applications) so it survives being pasted into chat apps:

```json
{"t":"Sunday walk","p":[["Anna","teal","hard"],["Ben","red","medium"]]}
```

- **The part after `#` never leaves your browser.** Browsers don't send it to the server, so GitHub only ever sees a request for the plain page, never the names or colors.
- **Nothing is stored.** No cookies, no localStorage, no database, no analytics.
- **No third parties.** No CDN, no Google Fonts, no trackers. A [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) in `index.html` makes the browser block any request to another server, so this isn't just a promise.
- **Sharing is your choice.** The link only goes where you send it. Tapping WhatsApp or Telegram opens that app (or its website on a computer) with the link filled in, so that service sees the link just like any other message you send there.

One honest note: the link is *encoded*, not *encrypted*. Anyone who has the link can see the names in it, which is the whole point of sharing it. Don't put anything in there you wouldn't write in the group chat.
