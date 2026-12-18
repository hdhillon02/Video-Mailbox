# 💌 video mail

**one design video a day, delivered like a little letter.**

I built this while I was doing social media marketing at Noon Design, where our audience was product designers. Coming from beauty, I had a whole new industry to get up to speed on, and instead of falling into a YouTube rabbit hole every time I sat down to "learn the industry," I vibe-coded this instead: a tiny pixel-art mailbox that hands me exactly one video a day on the topics/people I actually care about (AI + design, design tools, storytelling, a few specific creators). Open the envelope, watch, jot a quick note, seal it into the archive. That's it.

This way I'm actually learning instead of doomscrolling. 

## how it works
- A pixel-art desktop with a mailbox icon: click it to open today's letter
- Each "letter" is a hand-picked video (seeded topics: AI + design, design tools, storytelling, creative technologist content) or one pulled automatically from the real YouTube Data API
- Not feeling today's pick? Shuffle for another
- Add your own links any time: paste a YouTube URL and it drops into the queue
- Once you've watched one, seal it. it moves into an archive tab with your notes, so you can look back at what you've actually learned
- Everything's saved locally in your browser (no login, no database)

## tech stack
- Plain HTML/CSS/JS with the help of Claude 
- A single Netlify serverless function (`netlify/functions/fetch-videos.js`) that calls the real **YouTube Data API v3** to pull fresh videos on demand
- Deployed on **Netlify**
- State saved via `localStorage` (per-browser, no backend database)

## want your own?
Everything you need to deploy your own copy, including getting a free YouTube API key, is in the SETUP md file within the video mailbox folder. No coding experience required, just following steps. 

Fork it, swap the seed topics/creators for your own, and go. Enjoy!!
