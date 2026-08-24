// Netlify Function: fetch-videos
// Calls the real YouTube Data API v3 to find recent, relevant design videos.
// Requires an environment variable YOUTUBE_API_KEY set in Netlify site settings.

const TOPICS = [
  "product design process",
  "UX design storytelling",
  "AI design tools 2026",
  "figma design tutorial",
  "creative technologist",
  "design systems",
  "product design AI workflow",
  "UX research process",
];

exports.handler = async function (event) {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 200,
      body: JSON.stringify({
        error: "No YOUTUBE_API_KEY set in Netlify environment variables yet.",
      }),
    };
  }

  const topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];

  const params = new URLSearchParams({
    part: "snippet",
    type: "video",
    order: "relevance",
    maxResults: "6",
    q: topic,
    relevanceLanguage: "en",
    videoDuration: "medium", // avoid shorts/hour-long streams by default
    key: apiKey,
  });

  const url = `https://www.googleapis.com/youtube/v3/search?${params.toString()}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.error) {
      return {
        statusCode: 200,
        body: JSON.stringify({ error: data.error.message || "YouTube API error" }),
      };
    }

    const videos = (data.items || [])
      .filter((item) => item.id && item.id.videoId)
      .map((item) => ({
        videoId: item.id.videoId,
        title: item.snippet.title,
        creator: item.snippet.channelTitle,
        topic,
        blurb: item.snippet.description
          ? item.snippet.description.slice(0, 150)
          : `Found under "${topic}" via automatic YouTube search.`,
      }));

    return {
      statusCode: 200,
      body: JSON.stringify({ videos, topic }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
