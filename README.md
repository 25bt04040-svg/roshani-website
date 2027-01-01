# Roshani Technologies — Frontend Redesign

Static HTML/CSS/JS redesign of https://roshani.net (no build step, no dependencies).

## Preview
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Structure
- `index.html` — Home
- `about/`, `contact/`, `blog/`, `franchise/`
- `student-registration-form/`
- `nav-nirman-professional-bim-course/`
- `lakshaya-nirman-nata-aspirants/`
- `css/styles.css` — design system (tokens at the top of the file)
- `js/main.js` — nav, carousel, reveal animations, form validation, lightbox, modal

Folder names match the existing WordPress URLs, so routes are preserved.

## Supabase form submissions
Forms submit to the `public.website_submissions` table by default. `js/main.js` contains
the Supabase project URL and browser-safe publishable key. The key is intended for browser
use; never put a Supabase secret/service-role key in frontend code.

Run `supabase-setup.sql` in the Supabase SQL Editor to create the table and configure
Row Level Security for anonymous inserts. Each submission stores `form_type`, separate columns
(`full_name`, `phone`, `email`, `interested_in`, `course`, `city`, `message`), and a generated
`created_at` timestamp. Keep select access disabled for anonymous users.

To use a different backend for an individual form, set its `data-endpoint` attribute;
the endpoint receives the form fields as JSON.

## Login and Google sign-in
The `login.html` page supports Supabase email/password sign-in, account creation, and Google OAuth.
The Login link in the site navigation opens this page.

To enable Google sign-in, configure the Google provider in Supabase:
1. In Google Cloud Console, create an OAuth client ID for a web application and add
   `https://xuzbxpygskbtnbnyfyrk.supabase.co/auth/v1/callback` as an authorized redirect URI.
2. In Supabase, open **Authentication → Providers → Google**, enable the provider, and enter the
   Google client ID and client secret.
3. In **Authentication → URL Configuration**, set the deployed website URL as the Site URL and
   allow the deployed `/login.html` URL as a redirect URL (include local development URLs if needed).

Google sign-in redirects back to the current `login.html` URL, so deployments in a subdirectory
continue to work. Email/password accounts and Google sign-in require the Supabase project to be
available; do not put Google client secrets or Supabase service-role keys in browser code.

## Images
Images are loaded from the existing roshani.net uploads folder. If this is deployed on
the same server they work as-is; otherwise download them into an `images/` folder and update the paths.

## Applying to WordPress
This is a standalone frontend. To use it inside the existing WordPress/Elementor site, port
`css/styles.css` into a child theme and the page markup into templates.
