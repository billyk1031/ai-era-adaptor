export const taskAuditPath = '/start/task-audit/';

export const worksheetArticles = new Set([
  'will-ai-replace-my-job',
  'which-ai-skill-learn-next-role',
  'can-you-use-ai-tool-at-work',
  'how-to-ask-about-ai-job-interview',
  'should-you-apply-job-advert-ai-skills',
  'how-ai-is-changing-everyday-work',
]);

export const blogGuides = [
  {
    slug: 'will-ai-replace-my-job',
    category: 'jobs-and-careers',
    title: 'Assess your job risk',
    description: 'Check which tasks are changing, what evidence you have and what to do next.',
    links: [
      ['how-ai-is-changing-everyday-work', 'Map one piece of work in 20 minutes'],
      ['finding-work-after-ai-exposed-job', 'Look for work that combines your skills in a new way'],
      ['ai-job-change-career-progression', 'Check whether your career path still fits'],
      ['ai-job-less-enjoyable-change-careers', 'Decide what to do when your job becomes less rewarding'],
      ['mckinsey-ai-jobs-career-transition-2026', 'Work out if emerging roles are within reach'],
    ],
  },
  {
    slug: 'which-ai-skill-learn-next-role',
    category: 'jobs-and-careers',
    title: 'Choose an AI skill to practise',
    description: 'Pick a skill for the work you want to do and practise it on a small project.',
    links: [
      ['should-you-apply-job-advert-ai-skills', 'Show what you can do on your CV'],
      ['how-to-ask-about-ai-job-interview', 'Ask how AI affects the role you are interviewing for'],
      ['linkedin-ai-skills-career-plan', 'Put hiring data in context'],
      ['which-human-skills-become-more-valuable', 'Check where people still rely on your judgement'],
      ['ai-training-time-practise-work', 'Make time to practise on real tasks'],
      ['ai-training-more-than-tools', 'Plan what team training should cover'],
    ],
  },
  {
    slug: 'can-you-use-ai-tool-at-work',
    category: 'ai-policy-and-culture',
    title: 'Check whether you can use AI at work',
    description: 'Check permission for the tool, the task and the information involved.',
    links: [
      ['ai-policy-staff-can-apply', 'See if staff can apply the policy to their work'],
      ['when-workplace-ai-starts-getting-things-wrong', 'Spot errors that keep recurring'],
      ['when-ai-goes-wrong-who-can-pause-it', 'Decide who can pause the workflow'],
      ['does-workplace-need-ai-council', 'Decide if an AI council would help'],
      ['ai-adoption-barriers-staff-resistance', 'Investigate why a team is holding back'],
    ],
  },
  {
    slug: 'ai-agent-workplace-context',
    category: 'ai-and-workplace-change',
    title: 'Give AI agents the context they need',
    description: 'Decide what an agent needs to know and how it will keep that information current.',
    links: [
      ['scaling-ai-agents-at-work', 'Check if the workflow is ready for more agents'],
      ['where-work-goes-when-ai-speeds-up-a-task', 'Measure the workflow from request to completion'],
      ['when-ai-produces-more-can-your-team-finish-more', 'Find the review bottleneck'],
      ['where-does-ai-saved-time-go', 'Decide what to do with time the team actually saves'],
      ['ai-changes-tasks-redefine-roles', 'Agree who owns the work as tasks change'],
    ],
  },
] as const;
