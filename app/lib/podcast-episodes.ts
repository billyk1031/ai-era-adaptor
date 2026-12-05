type PodcastEpisode = { audioUrl: string; episodeUrl: string };

// Match RSS items to the canonical ADAPTOR article URL in the show notes.
const episodes: Record<string, PodcastEpisode | undefined> = {
  'agree-ai-human-responsibility-at-work': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/130707018/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-4%2F92ca8fd0-af06-e93a-f38f-6946cb8cab73.mp3',
    episodeUrl: 'https://podcasters.spotify.com/pod/show/billy-kan6/episodes/Before-AI-Changes-Your-Work--What-Should-Workers-Ask-to-Put-in-Writing-e3tjc4a',
  },
  'output-creators-add-value-with-ai': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/130707104/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-4%2F16d3684c-d881-6b3f-ee7f-8379a93d118d.mp3',
    episodeUrl: 'https://podcasters.spotify.com/pod/show/billy-kan6/episodes/How-Can-Output-Creators-Add-Value-When-AI-Produces-Good-Work-Quickly-e3tjc70',
  },
};

export function getPodcastEpisode(slug: string) {
  return Object.hasOwn(episodes, slug) ? episodes[slug] : undefined;
}
