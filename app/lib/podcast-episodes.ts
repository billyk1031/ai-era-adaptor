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
  'when-ai-adds-stress-at-work': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/130895795/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-7%2F955154e6-63c8-4d9a-3307-4be7b57f739e.mp3',
    episodeUrl: 'https://podcasters.spotify.com/pod/show/billy-kan6/episodes/What-to-Do-When-AI-Adds-Stress-to-Your-Working-Day-e3tp4fj',
  },
  'ai-team-collaboration-specialist-expertise': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/130972430/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-8%2F8e9f2db8-1bae-80a2-9760-cca4868f695d.mp3',
    episodeUrl: 'https://podcasters.spotify.com/pod/show/billy-kan6/episodes/When-AI-Helps-Teams-Do-More-Themselves--What-Do-They-Need-From-Each-Other-e3trfae',
  },
  'improve-ai-workflow-first-creative-job': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/131044779/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-9%2F39ba39b0-59a7-dfab-c324-b599b312b1a8.mp3',
    episodeUrl: 'https://creators.spotify.com/pod/profile/billy-kan6/episodes/How-to-Improve-Your-Teams-AI-Workflow-in-Your-First-Creative-Job-e3ttlvb',
  },
  'ai-can-change-hands-on-work': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/131120387/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-10%2F013bdedf-bc49-1409-3ec2-6522f2fd0932.mp3',
    episodeUrl: 'https://creators.spotify.com/pod/profile/billy-kan6/episodes/AI-Can-Change-All-Kinds-of-Work--How-Can-You-Prepare-e3tvvq3',
  },
  'how-teams-use-ai-for-the-same-task': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/131194711/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-11%2Fd1a5a919-3187-b400-851b-69661d1d9d28.mp3',
    episodeUrl: 'https://creators.spotify.com/pod/profile/billy-kan6/episodes/How-Does-Your-Team-Use-AI-for-the-Same-Task-e3u28cn',
  },
  'stand-out-job-interview-ai': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/131396791/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-14%2F056ba5ac-4615-a738-877d-7231c75203f4.mp3',
    episodeUrl: 'https://creators.spotify.com/pod/profile/billy-kan6/episodes/How-Can-You-Stand-Out-in-a-Job-Interview-When-Everyone-Can-Use-AI-e3u8dnn',
  },
  'ai-job-change-employer-training': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/131483074/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-15%2F65c22671-cf7c-f0d1-c1ad-7e599a8f8602.mp3',
    episodeUrl: 'https://creators.spotify.com/pod/profile/billy-kan6/episodes/When-AI-Changes-Your-Job--What-Should-Your-Employer-Teach-You-e3ub202',
  },
  'customer-service-experience-ai-conversation-design': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/131561682/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-16%2F01dc9fc1-f077-9a77-02c0-988c310a91e2.mp3',
    episodeUrl: 'https://podcasters.spotify.com/pod/show/billy-kan6/episodes/Could-Your-Customer-Service-Experience-Help-Shape-an-AI-Assistant-e3udeoi',
  },
  'freelancers-fixing-ai-generated-work': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/131643998/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-17%2Ffcb6606a-78fa-2433-b6bc-000e5e5bd31f.mp3',
    episodeUrl: 'https://podcasters.spotify.com/pod/show/billy-kan6/episodes/Fixing-AI-Generated-Work-Pays-the-Bills--What-Comes-Next-for-Freelancers-e3ufv4u',
  },
  'ai-staff-performance-assessment': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/131713475/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-18%2F962c4b15-74b6-ca08-3d3e-beded30a2a05.mp3',
    episodeUrl: 'https://podcasters.spotify.com/pod/show/billy-kan6/episodes/How-Can-Employers-Use-AI-to-Assess-Staff-Performance-Fairly-e3ui303',
  },
  'ai-case-notes-client-agreement': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/132018893/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-22%2F5fa2bbbc-388d-3a55-0375-d916b61be93d.mp3',
    episodeUrl: 'https://podcasters.spotify.com/pod/show/billy-kan6/episodes/When-AI-Writes-the-Case-Notes--What-Did-the-Client-Actually-Agree-To-e3urd8d',
  },
  'what-developers-should-learn-ai-coding': {
    audioUrl: 'https://anchor.fm/s/11b056a9c/podcast/play/132131628/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-11-24%2F8e2df90d-90e9-b641-e5c0-2af9a7c75b86.mp3',
    episodeUrl: 'https://podcasters.spotify.com/pod/show/billy-kan6/episodes/If-AI-Can-Write-the-Code--What-Should-Developers-Still-Learn-e3uurbc',
  },
};

export function getPodcastEpisode(slug: string) {
  return Object.hasOwn(episodes, slug) ? episodes[slug] : undefined;
}
