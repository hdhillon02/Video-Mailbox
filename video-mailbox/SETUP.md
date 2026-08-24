# Setting up your video mailbox on Netlify

This whole thing was vibe-coded with Claude — I described what I wanted (a cute daily "mailbox" that hands me one design video at a time instead of letting me fall down a YouTube rabbit hole) and Claude wrote the code. If you want to make your own version, you can literally paste this repo's files into a Claude conversation and ask it to customize the seed topics/videos, tweak the look, or add features.

This folder has everything you need:
- `index.html` — the app itself
- `netlify/functions/fetch-videos.js` — the backend piece that searches real YouTube videos
- `netlify.toml` — tells Netlify how to run the function

## Step 1: Get a free YouTube API key
1. Go to https://console.cloud.google.com/
2. Create a new project (any name, e.g. "video-mailbox")
3. In the search bar, search for **"YouTube Data API v3"** and click **Enable**
4. Go to **APIs & Services → Credentials → Create Credentials → API key**
5. Copy the key it gives you (looks like `AIzaSy...`) — keep this private, don't post it anywhere public

## Step 2: Put this project on GitHub (no coding tools needed)
1. Go to https://github.com and create a free account if you don't have one
2. Click **New repository**, name it something like `video-mailbox`, keep it private or public, click **Create repository**
3. On the repo page, click **Add file → Upload files**
4. Drag in all the files from this folder (keep the folder structure — GitHub will preserve `netlify/functions/fetch-videos.js` if you drag the whole folder in)
5. Click **Commit changes**

## Step 3: Connect it to Netlify
1. Go to https://app.netlify.com and sign up free (you can use your GitHub account to sign in)
2. Click **Add new site → Import an existing project**
3. Choose GitHub, authorize it, and select your `video-mailbox` repo
4. Leave build settings as default (no build command needed) and click **Deploy**

## Step 4: Add your API key to Netlify
1. In your new Netlify site, go to **Site configuration → Environment variables**
2. Click **Add a variable**
3. Key: `YOUTUBE_API_KEY`
4. Value: paste the key from Step 1
5. Save, then go to **Deploys** and click **Trigger deploy → Deploy site** so it picks up the new variable

## Step 5: You're live
Netlify will give you a URL like `https://your-site-name.netlify.app`. Open it, click the mailbox, and once you run through the seeded videos, hit "✨ find new videos automatically" — that calls your function, which calls YouTube, and drops fresh picks into the queue.

## Notes
- Notes and archive are saved in your browser's local storage — they'll stay put on that browser/device, but won't follow you to a different browser or phone. Ask me later if you want it to sync across devices (needs a small database, e.g. Supabase).
- The YouTube API free tier gives you 10,000 units/day — a search costs 100 units, so you get about 100 searches a day for free. Way more than you'll ever need for one search a day.
- If the auto-fetch button ever errors out, it's almost always the API key — double check it's saved correctly in Netlify's environment variables and that you re-deployed after adding it.
