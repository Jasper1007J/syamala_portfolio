# Syamala — Next.js portfolio

Use Node.js 22.12+ or 24 LTS. Open this directory and run npm ci followed by npm run dev. Open the home URL printed in the terminal without a section hash.

## Opening sequence

The opening runs on a fresh page load. Syamala’s name rises letter by letter over a red disc. The title lifts away to reveal the poster and portrait. Use Skip intro, Escape or scroll to dismiss. Section links and reduced-motion preferences bypass the animation. To replay, refresh the root URL without a hash.

- src/components/Welcome.tsx handles dismissal and accessibility.
- src/app/welcome.css holds the timings and animation curves. Keep the cleanup timer in Welcome.tsx longer than the last animation.
- src/data/portfolio.ts contains the name, intro labels, credits, contact details and image descriptions.
- public/images contains the locally optimized gallery and portrait assets. album.txt maps the filenames. The original PDF is public/portfolio.pdf.

## Production

Run npm run build to regenerate the included static out directory. Deploy its contents to the root of a static host. For local preview use npx serve out. The contact information and original PDF will be public if you publish this site.

The intro is a custom addition to the Pinterest-inspired layout.

## Gallery

Open /#gallery for a direct preview. The reference is the portrait mosaic in https://in.pinterest.com/pin/984951381041013127/. The browser version uses the supplied photos and CSS flex transitions. No reference footage or After Effects files are needed.

Select a smaller tile to feature it. Select the featured portrait to view the full image. The arrows advance through the sequence. Escape closes the viewer. Pause or play with the center control. Automatic cycling stops after manual selection, when the gallery leaves view or the tab is hidden. Reduced motion disables transitions and starts paused.

- src/data/portfolio.ts contains the album filenames, crop positions, column order, slideshow order and 3000 ms interval.
- src/components/Gallery.tsx controls the selected portrait, timer and dialog.
- src/app/gallery.css controls the tile proportions, motion and responsive layout. It is imported by src/app/globals.css.

For the previous Syamala-Next release, the four files above are the only source changes. Back up any local customizations before replacing them. No extra packages are needed.

## Editorial edition

The poster keeps the red portrait and layered type. The ivory, champagne and burgundy palette, locally hosted Cormorant Garamond, progress line, project links, and download seal are styled in src/app/editorial.css. Hero categories open their matching credits, including direct URLs such as /#credit-1. The navigation indicates the section currently in view.

Use the four-square gallery button to switch to a still grid. Swipe horizontally in the mosaic or viewer, or use the arrow keys. The grid returns to a paused mosaic. The email copy action uses the browser clipboard when available and falls back to text selection. Use HTTPS or localhost for clipboard access.

The separate standalone HTML preview embeds photos, fonts, JavaScript and the PDF. It uses the same React components with standard image elements for local viewing. Publish the Next.js output in out/ for hosting.

## Contact notifications

### Resend custom email

The contact form sends a branded email through `netlify/functions/contact.mts`.
Add these Netlify environment variables before enabling it:

- `RESEND_API_KEY` — a Resend API key
- `RESEND_FROM_EMAIL` — a sender on a domain verified in Resend, such as `Portfolio <hello@example.com>`
- `CONTACT_TO_EMAIL` — the inbox that should receive enquiries

Deploy after adding the variables. The form replies to the visitor's submitted email.

Netlify Forms reads the hidden form in `public/contact.html` during deployment.
Keep its field names in sync with ContactSection. Enable form detection in
Netlify under Forms before deploying. If detection was off, redeploy after enabling it.
Verify that `portfolio-contact` appears under Forms.

In Project configuration → Notifications → Emails and webhooks → Form submission
notifications, add an Email notification for `portfolio-contact` to
`syamala.t@gmail.com`. Check for an existing notification first to avoid duplicates.
The visitor's email field provides the reply address. Successful submission
means Netlify accepted the request. Confirm delivery separately by checking
a test submission in Forms and in the destination inbox.
