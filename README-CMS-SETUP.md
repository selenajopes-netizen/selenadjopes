# Selena D Jopes website + CMS

## What this is
Your author site, plus a CMS (content management system) called Decap CMS.
It is free and open source, and it is the standard CMS for Netlify sites.

- The public site looks and works exactly the same as before.
- The CMS lives at: https://selenadjopes.netlify.app/admin
- In the CMS you can edit: the hero text and quote, all the books
  (title, cover, description, buy link, status), the About paragraphs,
  and the Facebook link. No coding, just fill in boxes and hit Publish.
- All the editable words live in one file: content/site.json

## How it works
1. You (or whoever edits the site) log in at /admin.
2. You change a book or a paragraph and hit Publish.
3. The change saves to the site's GitHub repo, Netlify rebuilds
   the site automatically, and the live site updates in about a minute.

## To switch it on (one-time setup, about 15 minutes)
Your site is currently uploaded by drag-and-drop (Netlify Drop), which
has no place for a CMS to save to. So it needs to move to a GitHub repo
first. Steps:

1. Create a free GitHub account (if you do not have one) and a new
   repository called selenadjopes. Upload this whole folder into it.
2. In Netlify, link the selenadjopes site to that GitHub repo
   (Site settings > Build & deploy > Link repository), branch: main.
3. In Netlify, turn on Identity (Site settings > Identity > Enable
   Identity) and Git Gateway (Identity > Services > Enable Git Gateway).
4. In Identity, invite the people who should be able to edit
   (yourself, and anyone else who needs it). They get an email invite
   and set their own password. Nobody shares a password.
5. Go to https://selenadjopes.netlify.app/admin and log in.

Until steps 1-4 are done, the /admin page will load but logins will
not work. That is expected - the CMS has nowhere to save yet.

## Files
- index.html / styles.css / script.js - the public site. script.js now
  reads content/site.json and fills in the books, hero, about and
  connect sections. If site.json ever fails to load, the words already
  written in index.html still show.
- content/site.json - all editable content in one place.
- admin/index.html - loads the Decap CMS app.
- admin/config.yml - tells the CMS what can be edited and where it saves.
- assets/ - covers and photos, including newly uploaded ones.
