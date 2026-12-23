export const siteConfig = {
  name: 'Be an AI-Era ADAPTOR',
  shortName: 'ADAPTOR',
  url: 'https://ai-era-adaptor.com',
  amazonUrl: 'https://www.amazon.com/dp/B0HB5VNWJ9',
  linkedinUrl: 'https://www.linkedin.com/in/billykan/',
  author: 'Billy Kan',
} as const;

export type ProfileSlug = 'administrative-operators' | 'digital-builders' | 'analysts' | 'professional-advisors' | 'team-coordinators' | 'output-creators' | 'relationship-workers';

export type Profile = {
  slug: ProfileSlug;
  letter: string;
  name: string;
  nature: string;
  exposure: string;
  value: string;
  examples: string[];
  reflectionPrompt: string;
  accent: string;
};

export const profiles: Profile[] = [
  { slug: 'administrative-operators', letter: 'A', name: 'Administrative Operators', nature: 'Keep processes, schedules, records, documents, and internal operations moving.', exposure: 'Routine administration may be automated, consolidated, or self-served by managers using AI-enabled tools.', value: 'Context, reliability, exception handling, practical organisational knowledge, and judgement about timing and sensitivity.', examples: ['Diary management', 'Inbox triage', 'Document preparation', 'Action tracking', 'Operational support'], reflectionPrompt: 'Which routine tasks take most of your time? Where do people rely on your judgement to catch an exception, protect sensitive information, or keep work moving?', accent: 'blue' },
  { slug: 'digital-builders', letter: 'D', name: 'Digital Builders', nature: 'Create, configure, code, automate, design, maintain, or implement digital systems and outputs.', exposure: 'AI can accelerate basic implementation, generate code and drafts, and reduce demand for low-level technical output.', value: 'System thinking, architecture judgement, testing, integration, user empathy, maintainability, and delivery ownership.', examples: ['Software development', 'Automation', 'Technical implementation', 'System configuration', 'Digital design'], reflectionPrompt: 'Which parts of building or maintaining a system are becoming faster to produce? Where do integration, testing, reliability, or user needs still depend on your judgement?', accent: 'violet' },
  { slug: 'analysts', letter: 'A', name: 'Analysts', nature: 'Research, interpret information, compare options, analyse data, and support decisions.', exposure: 'AI can summarise, compare, draft analysis, generate reports, and produce plausible first-pass recommendations.', value: 'Problem framing, evidence quality judgement, interpretation, business context, and knowing what matters.', examples: ['Desk research', 'Market analysis', 'Reporting', 'Data interpretation', 'Decision support'], reflectionPrompt: 'Which parts of your analysis are now easier to generate? What do you do to test evidence, frame the right question, or explain what a finding means in this particular context?', accent: 'green' },
  { slug: 'professional-advisors', letter: 'P', name: 'Professional Advisors', nature: 'Provide expertise, judgement, compliance support, consulting, coaching, or specialist services.', exposure: 'Clients and users may use AI for generic advice, basic drafting, or first-pass interpretation before involving a human advisor.', value: 'Trust, accountability, tailored judgement, risk interpretation, ethical sensitivity, and implementation support.', examples: ['HR advice', 'Consulting', 'Coaching', 'Compliance guidance', 'Specialist training'], reflectionPrompt: 'What advice could a client or colleague get from a generic AI response? What changes when you understand their circumstances, carry accountability, or help them put advice into practice?', accent: 'orange' },
  { slug: 'team-coordinators', letter: 'T', name: 'Team Coordinators', nature: 'Coordinate people, projects, delivery, stakeholders, decisions, and execution.', exposure: 'AI may reduce reporting, meeting, tracking, planning, and coordination overhead.', value: 'Prioritisation, conflict resolution, trade-off management, people leadership, accountability, and change leadership.', examples: ['Project management', 'Delivery management', 'Stakeholder coordination', 'Operations management', 'Change coordination'], reflectionPrompt: 'Which coordination work is mainly information gathering or reporting? Where do priorities conflict, people need a decision, or a hand-off needs your intervention?', accent: 'red' },
  { slug: 'output-creators', letter: 'O', name: 'Output Creators', nature: 'Produce written, visual, strategic, educational, communication, or creative outputs.', exposure: 'Good-enough drafts, images, summaries, posts, proposals, and communication assets are becoming cheaper to produce.', value: 'Taste, originality, editorial judgement, audience understanding, brand voice, message clarity, and commercial intent.', examples: ['Copywriting', 'Presentations', 'Training materials', 'Marketing emails', 'Creative concepts'], reflectionPrompt: 'Which outputs can now be drafted quickly? What do you contribute through audience understanding, editorial judgement, originality, or making the work serve a real purpose?', accent: 'pink' },
  { slug: 'relationship-workers', letter: 'R', name: 'Relationship Workers', nature: 'Create value through direct human interaction with customers, clients, users, patients, or communities.', exposure: 'Routine interactions may move to chatbots, AI assistants, self-service portals, or automated workflows.', value: 'Trust, empathy, emotional intelligence, escalation handling, negotiation, service recovery, and relationship depth.', examples: ['Customer service', 'Account management', 'Customer success', 'Complaint handling', 'Stakeholder engagement'], reflectionPrompt: 'Which interactions are routine and could be self-served? When does someone need you to understand their situation, handle an exception, rebuild trust, or stay accountable for a resolution?', accent: 'teal' },
];

export type ArticleParagraph = string | (string | { text: string; href: string })[];
export type ArticleSection = {
  heading?: string;
  paragraphs?: ArticleParagraph[];
  bullets?: ArticleParagraph[];
  steps?: ArticleParagraph[];
  callout?: boolean;
  table?: { caption: string; columns: string[]; rows: ArticleParagraph[][] };
};
export type ArticleSource = { title: string; url: string; date: string };
export type Article = { slug: string; title: string; description: string; category: string; type: 'Knowledge / Advice' | 'Coaching' | 'News reflection' | 'Explainer' | 'Advice' | 'Analysis' | 'Opinion' | 'Workplace guide'; date: string; updatedDate?: string; updateNote?: string; readTime: string; intro: ArticleParagraph; profiles: ProfileSlug[]; sections: ArticleSection[]; related: string[]; heroImage?: { src: string; alt: string; width: number; height: number }; sources?: ArticleSource[]; sourceNote?: string };

export const categories = [
  { name: 'AI and Workplace Change', slug: 'ai-and-workplace-change', description: 'How AI changes tasks, roles, workflows, and expectations at work.' },
  { name: 'Jobs and Careers in the AI Era', slug: 'jobs-and-careers', description: 'Clear thinking for people making career decisions while work is changing.' },
  { name: 'AI Job News and Current Affairs', slug: 'ai-job-news', description: 'News, labour-market evidence, company announcements, and what they may mean.' },
  { name: 'Human Value, Skills and Leadership', slug: 'human-value', description: 'The judgement, trust, context, and leadership that work still needs.' },
  { name: 'AI Policy, Risk and Workplace Culture', slug: 'ai-policy-and-culture', description: 'The practical questions organisations need to ask before and during adoption.' },
] as const;

export const articles: Article[] = [
{
  "slug": "what-developers-should-learn-ai-coding",
  "title": "If AI Can Write the Code, What Should Developers Still Learn?",
  "description": "When AI writes the code, which skills should developers learn? Use your last piece of rework to choose between writing specifications and designing software.",
  "category": "Human Value, Skills and Leadership",
  "type": "Opinion",
  "date": "2026-12-23",
  "readTime": "3 min read",
  "heroImage": {
    "src": "/everyday-work-audit.webp",
    "alt": "A person sketches a workflow diagram beside a laptop.",
    "width": 1594,
    "height": 986
  },
  "intro": "When AI produces bad code, I suspect we’re often too quick to blame the technology.",
  "profiles": [
    "digital-builders"
  ],
  "sections": [
    {
      "paragraphs": [
        "I think some of the companies selling these tools make software development look far too easy. They show you how to turn a few sentences into a working app. What gets far less attention is the work involved in making that app part of a system other people depend on.",
        "If the message you take away is that anyone can now develop software, why would you think you still need to learn how to design it?"
      ]
    },
    {
      "heading": "What did we ask the AI to build?",
      "paragraphs": [
        [
          "In ",
          {
            "text": "IEEE Spectrum",
            "href": "https://spectrum.ieee.org/ai-code-review-software-engineers"
          },
          ", Amazon engineer McLaren Stanley described how an AI agent generated 25,000 lines of code using the wrong version of Swift. The specification didn’t say which version to use. Changing it afterwards produced 600 errors."
        ],
        "Stanley threw the code away, amended the specification and started again. He said the agent generated the code correctly in 15 minutes.",
        [
          "The same tool that produced the problem could do the job once it had ",
          {
            "text": "the information it needed",
            "href": "/blog/ai-agent-workplace-context/"
          },
          ". I’d be more interested in how that requirement came to be left out than in how quickly a developer could fix 600 errors."
        ],
        "Of course, AI can still make mistakes when the instructions are clear. But a more capable model can also do an excellent job of building the wrong thing."
      ]
    },
    {
      "heading": "The basics I’d learn",
      "paragraphs": [
        [
          "When I suggest developers go back to basics, I’d put learning to write a good functional specification ahead of learning another programming language or trying the latest coding tool. You need to understand ",
          {
            "text": "the business decision behind the code",
            "href": "/blog/show-your-value-ai-assisted-developer/"
          },
          " well enough to say what the software should do when two requirements conflict. Often the people asking for the change have yet to agree on that themselves."
        ],
        "Then there’s the architecture. Where does the new behaviour belong in the existing system? That decision affects how many things you’ll need to change the next time the business changes its mind.",
        [
          "You’ll also need to know which tests to run and how to undo a change if it causes problems. Your team may already have guidelines for both. ",
          {
            "text": "Ars Technica reported",
            "href": "https://arstechnica.com/ai/2026/08/cloudflare-open-sources-vibe-coding-platform-for-people-who-arent-coders/"
          },
          " that Cloudflare gave staff outside engineering the ability to build apps using AI. As use grew, the company put its engineering standards into a guide that both developers and AI agents could use to review code."
        ],
        "I can imagine a time when a sound design, an accurate specification and reliable automated checks give us enough confidence to release some changes without a person reviewing the code. I’d want to see how well those checks catch the failures that matter in the system concerned before I’d give up human review.",
        "Even then, somebody has to decide whether the specification describes what people actually need. That’s where I’d invest in my career as a developer."
      ]
    },
    {
      "heading": "Where would you start?",
      "paragraphs": [
        [
          "If your work fits the ADAPTOR ",
          {
            "text": "Digital Builders",
            "href": "/profiles/digital-builders/"
          },
          " profile, think about the last AI-assisted change you had to redo. Use it to start your ",
          {
            "text": "Personal SWOT",
            "href": "/framework/#personal-swot"
          },
          "."
        ],
        "Look at what you spotted yourself and where you needed someone else’s help. Which decisions do colleagues already trust you to make? As AI takes on more of the coding, look for opportunities to get involved in the decisions you usually inherit.",
        "If architecture is where you need experience, set yourself a goal of designing one change in the next three months. Ask to join the discussion while the options are still open. Take your preferred design to the colleague who usually makes that decision and explain what would be harder to change later if you chose the alternative.",
        "If the last piece of rework came from a misunderstanding about what users needed, I’d start earlier. Offer to write the next functional specification and agree with the people who’ll use the system how they’ll know it works.",
        "If you usually get involved once the specification is ready, ask to be there when it’s written."
      ]
    }
  ],
  "sources": [
    {
      "title": "Aaron Mok, IEEE Spectrum",
      "url": "https://spectrum.ieee.org/ai-code-review-software-engineers",
      "date": "8 September 2026"
    },
    {
      "title": "Jeremy Hsu, Ars Technica",
      "url": "https://arstechnica.com/ai/2026/08/cloudflare-open-sources-vibe-coding-platform-for-people-who-arent-coders/",
      "date": "6 August 2026"
    }
  ],
  "related": [
    "show-your-value-ai-assisted-developer",
    "ai-agent-workplace-context",
    "ai-coding-assistants-junior-tech-hiring"
  ]
},

{
  "slug": "ai-case-notes-client-agreement",
  "title": "When AI Writes the Case Notes, What Did the Client Actually Agree To?",
  "description": "When AI drafts case notes and client letters, how can advisers and administrators check what the client agreed to before anyone acts?",
  "category": "AI and Workplace Change",
  "type": "Knowledge / Advice",
  "date": "2026-12-22",
  "readTime": "3 min read",
  "heroImage": {
    "src": "/blog/advisor-client-question-context-v2.webp",
    "alt": "An adviser with a pen and notes beside a laptop talks through the next steps with a client.",
    "width": 1584,
    "height": 993
  },
  "intro": "At Citizens Advice Worcester and Herefordshire, advisers used AI to transcribe conversations with clients. The team also worked on a tool that could turn information from an appointment into both case notes and documents for the client. One adviser said that, at first, checking and editing the results could take longer than writing up the case the old way. As advisers worked with the supplier to improve the tool, the time it took to write up a case came down.",
  "profiles": [
    "professional-advisors",
    "administrative-operators"
  ],
  "sections": [
    {
      "paragraphs": [
        [
          "What caught my attention in the ",
          {
            "text": "Money and Pensions Service report on debt advice in England",
            "href": "https://maps.org.uk/content/dam/maps-corporate/en/our-work/debt-advice/maps-debt-advice-impact-report-2025-26.pdf#page=25"
          },
          " was what happened during the appointments. Eight projects reported that transcription helped advisers give clients more of their attention."
        ],
        "I’d take the opportunity to settle a question that can be surprisingly hard to answer once the client has left. Which parts of my advice have they decided to act on?"
      ]
    },
    {
      "heading": "Give the client a chance to correct you",
      "paragraphs": [
        "If AI drafts the case notes and the follow-up letter from the same conversation, both can tell exactly the same story. A suggestion the client liked could appear as a decision in both. Comparing the drafts won’t reveal the mistake.",
        [
          "For ",
          {
            "text": "Professional Advisors",
            "href": "/profiles/professional-advisors/"
          },
          ", part of the ",
          {
            "text": "value of professional advice",
            "href": "/blog/ai-professional-advice-client-value/"
          },
          " lies in understanding how a client’s circumstances affect the recommendation. The client may agree it’s a good idea and still have a reason to wait."
        ],
        "Before you finish, tell the client what you understand they’ve decided and what you’ll do next. Give them room to correct you. If they’re waiting for more information, agree who will get it and when you’ll speak again. Check the AI draft against that exchange while it’s fresh in your mind."
      ]
    },
    {
      "heading": "What should go on the task list?",
      "paragraphs": [
        [
          "For ",
          {
            "text": "Administrative Operators",
            "href": "/profiles/administrative-operators/"
          },
          ", a useful question when reviewing an AI-generated task is whether the person picking it up has the go-ahead to act. If a decision is still open, put the agreed follow-up on the task list and make clear what has to happen before anyone can proceed."
        ],
        "Imagine a training adviser recommends a workshop in March. The client says the dates look good and asks about availability. The AI puts “Book March workshop” on the task list. The administrator knows the venue charges for cancellations. She checks with the adviser, who confirms the client still needs budget approval. She asks the venue whether it can hold the dates free of charge and updates the client.",
        [
          "If you can’t tell what the client agreed to, take the specific question back to the adviser. If you manage the team, look at ",
          {
            "text": "the cases that need extra help",
            "href": "/blog/ai-support-for-harder-cases-at-work/"
          },
          ". Which questions keep coming back? A small change to how advisers close a meeting could save several people the trouble of reconstructing it afterwards."
        ],
        "The next time you hand over a case, ask the colleague taking it on what they’ll do first. If they’re ready to carry out a recommendation the client is still considering, you’ve caught the problem while there’s time to put it right."
      ]
    }
  ],
  "sources": [
    {
      "title": "Money and Pensions Service, The Money and Pensions Service-Funded Debt Advice Impact Report 2025/26",
      "url": "https://maps.org.uk/content/dam/maps-corporate/en/our-work/debt-advice/maps-debt-advice-impact-report-2025-26.pdf#page=25",
      "date": "November 2026, page 25"
    },
    {
      "title": "Christy McAleese, How innovative use of AI is improving debt advice services",
      "url": "https://maps.org.uk/en/media-centre/financial-wellbeing-blog/2026/how-innovative-use-of-ai-is-improving-debt-advice-services",
      "date": "Money and Pensions Service, 30 November 2026"
    }
  ],
  "related": [
    "ai-professional-advice-client-value",
    "ai-support-for-harder-cases-at-work",
    "ai-agent-workplace-context"
  ]
},
{
  "slug": "ai-staff-performance-assessment",
  "title": "How Can Employers Use AI to Assess Staff Performance Fairly?",
  "description": "How employers can explain AI monitoring, use scores fairly in appraisals and help staff turn feedback into better work.",
  "category": "AI Policy, Risk and Workplace Culture",
  "type": "Knowledge / Advice",
  "date": "2026-12-18",
  "readTime": "3 min read",
  "heroImage": {
    "src": "/blog/ai-call-assessment.webp",
    "alt": "An adviser wearing a headset points to a highlighted moment in a recorded call as she and her manager review the scores.",
    "width": 1586,
    "height": 992
  },
  "intro": "In October 2026, The Guardian reported that Co-op Legal Services was using AI to assess more than 50 aspects of each customer call. Some of the people ringing for advice have recently lost someone close to them.",
  "profiles": [
    "relationship-workers"
  ],
  "sections": [
    {
      "paragraphs": [
        [
          "Speaking to ",
          {
            "text": "Robert Booth at The Guardian",
            "href": "https://www.theguardian.com/technology/2026/oct/08/co-op-legal-services-ai-customer-phone-call-surveillance"
          },
          ", one employee said the monitoring created a sense of distrust. Occasional checks felt very different from having every word assessed."
        ],
        "The Co-op said AI made it practical to review every conversation for quality and helped managers give staff more informed coaching and support. It said the decisions stayed with people.",
        "I can see the appeal of being able to spot a recurring problem that a manager might miss in a handful of calls. I can also understand the pressure of wondering how every conversation will affect your appraisal.",
        "That’s why I’d want an employer to answer one question up front. What happens if the AI gives my work a poor score?"
      ]
    },
    {
      "heading": "Show staff what the assessment will look like",
      "paragraphs": [
        [
          "Before introducing AI monitoring, ",
          {
            "text": "talk to the people doing the work",
            "href": "/blog/how-employers-should-talk-about-ai/"
          },
          " about the problem you’re trying to solve. Could you learn enough by reviewing a sample? If you want to assess every piece of work, explain why."
        ],
        "Show the team a sample assessment. Walk them through what the system records, how often it runs and which criteria it uses to score the work. Explain who can see the underlying data and the results, how long you’ll keep them and what decisions they can influence.",
        "Ask staff which parts of their work would be hard to judge from that information. They may spot a gap in the assessment before you start using it."
      ]
    },
    {
      "heading": "Be clear about what counts towards an appraisal",
      "paragraphs": [
        "If you introduce AI scores for coaching alone, keep them out of formal appraisals. If you’re considering a change, discuss it with staff before it takes effect. Keep your original promise about the records you’ve already collected.",
        "Where AI assessments do form part of performance management, I’d put a fair policy in place from the outset. It should set out the standards for each role, how much weight the AI assessment carries and what other evidence the manager will consider.",
        [
          "Give employees a chance to see the assessment and explain the circumstances before the manager reaches a decision. The manager should be able to explain the decision in their own words. Make clear ",
          {
            "text": "who can review a disputed assessment",
            "href": "/blog/staff-challenge-ai-decisions-work/"
          },
          " and how to get an error corrected."
        ]
      ]
    },
    {
      "heading": "What can you learn from your results?",
      "paragraphs": [
        "If you receive an AI assessment, look for a pattern you recognise in your work. Ask your manager to go through a few examples with you, including one that went well. What did you do differently, and did it make a difference to the person relying on your work?",
        [
          "For ",
          {
            "text": "Relationship Workers",
            "href": "/profiles/relationship-workers/"
          },
          ", one useful clue is why customers ring back. Imagine your feedback suggests you sometimes finish a call without explaining what happens next. You and your manager listen back. You gave each caller a date, but several rang back because they were unsure who would contact whom. On the calls that went well, you’d made that clear. You decide to try the same approach on similar calls and check whether fewer people need to ring back for clarification."
        ],
        "Choose one thing you’d like to improve and agree what support you need. At your next meeting, bring a piece of work that shows what difference the change made. If the result improved but your score fell, that’s a good reason to look again at what the AI is measuring."
      ]
    },
    {
      "heading": "Keep the conversation open",
      "paragraphs": [
        "Managers need feedback too. Ask staff how being monitored affects the way they work and whether they feel under pressure to chase a higher score. Give them a way to raise concerns privately, then tell the team what you’ve changed and why.",
        "I think open communication between employers and employees is the key to making AI monitoring work. Staff need to know how their performance is being judged, and employers need to hear when an assessment makes it harder to do a good job."
      ]
    }
  ],
  "sources": [
    {
      "title": "Robert Booth, ‘Dystopian’: Co-op becomes latest firm to put staff under AI surveillance, The Guardian",
      "url": "https://www.theguardian.com/technology/2026/oct/08/co-op-legal-services-ai-customer-phone-call-surveillance",
      "date": "8 October 2026"
    }
  ],
  "related": [
    "how-employers-should-talk-about-ai",
    "staff-challenge-ai-decisions-work",
    "ai-job-change-employer-training"
  ]
},

{
  "slug": "freelancers-fixing-ai-generated-work",
  "title": "Fixing AI-Generated Work Pays the Bills. What Comes Next for Freelancers?",
  "description": "Fixing AI drafts can pay the bills, but what happens when clients need less help? How freelancers can use AI to develop their own creative work.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Opinion",
  "date": "2026-12-17",
  "readTime": "3 min read",
  "heroImage": {
    "src": "/work-profiles/output-creators.jpg",
    "alt": "Storyboard sketches, colour swatches and a finished landscape illustration on a designer’s desk.",
    "width": 1254,
    "height": 1254
  },
  "intro": [
    "In 2024, a client asked Australian freelance writer and editor Kym Dunbar to revise an AI-generated article. By the time ",
    {
      "text": "Aaron Mok reported on her work in The Guardian",
      "href": "https://www.theguardian.com/technology/2026/sep/02/ai-jobs-freelance-cleanup"
    },
    " in September 2026, cleaning up AI-generated work accounted for about 60% of her workload. Commissions to write original copy had dwindled."
  ],
  "profiles": [
    "output-creators"
  ],
  "sections": [
    {
      "paragraphs": [
        "Dunbar enjoyed turning a weak draft into something worth reading. Illustrator Todd Van Linda preferred making original work and had stopped taking AI cleanup jobs.",
        "I can understand why spending your day fixing someone else’s AI mistakes might put you off using it yourself. But if that’s how you usually come across AI, you’re seeing it at the point where someone else has struggled with it."
      ]
    },
    {
      "heading": "What could AI do in your hands?",
      "paragraphs": [
        "By the time a client sends you a draft, they’ve already decided what to ask for and which ideas to keep. You might have taken the work in a different direction from the start.",
        [
          "That’s why I’d encourage writers, designers and other ",
          {
            "text": "Output Creators",
            "href": "/profiles/output-creators/"
          },
          " to explore AI in their own creative work, even if they’d happily turn down another cleanup job."
        ],
        "In the short term, using AI to speed up routine corrections could make those commissions more worthwhile. I’d also be interested in ideas you usually have to set aside because there’s no time to try them.",
        "Imagine you design training materials. With AI, you could turn the trickiest part of a guide into a short practice exercise and see whether new starters handle that task without asking for help.",
        [
          "Of course, if you spend all the time you save correcting what AI produces, you’re back where you started. I’d judge the benefit by ",
          {
            "text": "what changed for the audience",
            "href": "/blog/output-creators-add-value-with-ai/"
          },
          "."
        ]
      ]
    },
    {
      "heading": "What would you like clients to hire you for next?",
      "paragraphs": [
        "Dunbar could see much of that cleanup work disappearing as clients got better results from AI. The same technology that brought her a new source of work could take it away again.",
        [
          "That’s where I’d find a ",
          {
            "text": "personal AI-Era SWOT",
            "href": "/framework/#personal-swot"
          },
          " useful. A fall in demand for repairs is a potential threat. How exposed you are depends partly on how much of your income comes from them. The opportunity may lie in a strength your clients rarely get to see because they bring you in so late."
        ],
        [
          "A longer-term goal could be to ",
          {
            "text": "build a regular source of work",
            "href": "/blog/ai-freelance-services-personal-swot/"
          },
          " around that strength. One sign of progress would be a client who used to send you a finished draft coming back with a problem they’d like you to help them solve."
        ],
        "If you had the chance to shape the work from the beginning, where would you bring AI in? You might give it quite a different job from the one your client gave it."
      ]
    }
  ],
  "related": [
    "output-creators-add-value-with-ai",
    "ai-freelance-services-personal-swot"
  ],
  "sources": [
    {
      "title": "Aaron Mok, The Guardian, ‘Freelancers are getting buried with “soulless” AI slop cleanup’",
      "url": "https://www.theguardian.com/technology/2026/sep/02/ai-jobs-freelance-cleanup",
      "date": "2 September 2026"
    }
  ]
},

{
  "slug": "customer-service-experience-ai-conversation-design",
  "title": "Could Your Customer Service Experience Help Shape an AI Assistant?",
  "description": "Could you help design the conversations an AI assistant has with customers? Use two cases from your service work to find out whether you’d enjoy it.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Coaching",
  "date": "2026-12-16",
  "readTime": "3 min read",
  "heroImage": {
    "src": "/blog/advisor-client-question-context-v2.webp",
    "alt": "Two people discuss a sheet of paper beside an open laptop.",
    "width": 1584,
    "height": 993
  },
  "intro": "By the time a customer reaches you, they may already have had a perfectly accurate answer from your AI assistant. What did you have to ask before you could actually help them?",
  "profiles": [
    "relationship-workers"
  ],
  "sections": [
    {
      "paragraphs": [
        "If you often find yourself asking the same follow-up question, you may have spotted a way to improve the assistant. You’ve also got a starting point for finding out whether you’d enjoy designing customer conversations."
      ]
    },
    {
      "heading": "Who decides what the assistant asks next?",
      "paragraphs": [
        [
          "Writing in ",
          {
            "text": "TechRadar Pro",
            "href": "https://www.techradar.com/pro/uk-customer-service-cant-rely-on-ai-to-solve-all-its-problems"
          },
          ", James Towner of ArvatoConnect argues that UK customer service teams should look among their own advisers for people to help run AI services. He describes the work of designing conversations, building the assistant and investigating how well it serves customers once it’s in use."
        ],
        [
          "For ",
          {
            "text": "Relationship Workers",
            "href": "/profiles/relationship-workers/"
          },
          ", part of the appeal of the job may be the chance to put things right for someone. How would you feel about spending some of that time working out why other customers keep getting stuck in the same place?"
        ],
        "Think back to a conversation where your question changed what happened next. What did you know about the service that prompted you to ask it?",
        "Imagine two members asking how to cancel their gym membership. The assistant explains how to give notice. You know the gym also lets members freeze their membership during a long absence, so you ask, ‘Are you planning to come back?’ One member is moving away. The other is working abroad for three months and wants to keep their current rate. You check the terms and find that a freeze would let them do that. How could the assistant offer that choice without making it harder for the first member to cancel?"
      ]
    },
    {
      "heading": "Would your question help other customers?",
      "paragraphs": [
        [
          "In a ",
          {
            "text": "personal SWOT",
            "href": "/framework/#personal-swot"
          },
          ", knowing when to ask that question could be a strength. To find out whether there’s an opportunity to use it more widely, ask who reviews conversations that end with a customer requesting an adviser. What are they trying to improve at the moment?"
        ],
        "If they recognise the problem you’ve spotted, ask to join their next review. Take two anonymised cases you’re allowed to share where customers made similar requests but needed different help. Show your colleague where you’d change the conversation and how each answer would affect the next step.",
        "Together, try the question on a few more closed cases. Look for one where it would send someone the wrong way. You may find that customers have already given the assistant the information it needs. In that case, asking again could be the very thing that frustrates them.",
        [
          "Sometimes the best change is to ",
          {
            "text": "give the adviser who takes over",
            "href": "/blog/ai-support-for-harder-cases-at-work/"
          },
          " the details the customer has already supplied. If you manage the team, arrange cover so the adviser can stay for the review and hear what happens to their suggestion."
        ]
      ]
    },
    {
      "heading": "Which part would you like to do again?",
      "paragraphs": [
        [
          "If you enjoyed working out how the conversation could go in different directions, ask to help design the next one. If you were more interested in why customers kept coming back, ask to work with the person who investigates repeat enquiries. Either experience can help you ",
          {
            "text": "choose a skill to develop",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          "."
        ],
        "You might also come away wanting to spend as much time as possible talking to customers. You can have a say in how the assistant works and still be the person customers turn to when they need help."
      ]
    }
  ],
  "related": [
    "which-ai-skill-learn-next-role",
    "ai-support-for-harder-cases-at-work"
  ],
  "sources": [
    {
      "title": "James Towner, UK customer service can’t rely on AI to solve all its problems, TechRadar Pro",
      "date": "14 December 2026",
      "url": "https://www.techradar.com/pro/uk-customer-service-cant-rely-on-ai-to-solve-all-its-problems"
    }
  ]
},

{
  "slug": "ai-job-change-employer-training",
  "title": "When AI Changes Your Job, What Should Your Employer Teach You?",
  "description": "When AI changes your responsibilities, agree what you can already handle, what your employer will teach you and when you’re ready to decide independently.",
  "category": "Human Value, Skills and Leadership",
  "type": "Knowledge / Advice",
  "date": "2026-12-15",
  "readTime": "4 min read",
  "heroImage": {
    "src": "/blog/ai-training-practice-hero.webp",
    "alt": "Two colleagues compare a draft with source material at a desk.",
    "width": 1440,
    "height": 901
  },
  "intro": "When AI changes a job you’ve done for years, how do you work out what training you need? I’d start by asking your manager, ‘What will you expect me to do on my own for the first time?’",
  "profiles": [
    "analysts"
  ],
  "sections": [
    {
      "heading": "What’s new about the job?",
      "paragraphs": [
        "When your team first starts using AI, your experience can help you spot a poor recommendation. You may still need someone to show you which records the tool can draw on and how to check what it left out.",
        "There’s a second change that’s easy to miss. Once AI takes over part of a task, your manager may ask you to make a decision that a more senior colleague used to make. You could know the old task inside out and have very little experience of making that decision.",
        [
          {
            "text": "Acas advises employers",
            "href": "https://www.acas.org.uk/one-third-of-employers-think-ai-will-increase-productivity"
          },
          " to involve staff when introducing AI and points out that people may need training to get useful results. If you manage the team, bring the person who currently makes the decision into that conversation. They can explain what they look for before they act on a recommendation and when they’d seek a second opinion."
        ]
      ]
    },
    {
      "heading": "What can you already do?",
      "paragraphs": [
        [
          "If your own ",
          {
            "text": "responsibilities are changing",
            "href": "/blog/ai-changes-tasks-redefine-roles/"
          },
          ", take a recent piece of work to your manager. Talk through where you used to hand it over. Ask what the other person did next and which parts you’ll now be taking on."
        ],
        [
          "You may already have enough experience to handle some of that work. For the part you’re least familiar with, agree on a ",
          {
            "text": "short-term goal",
            "href": "/framework/#goals"
          },
          ". Describe the decision you want to be able to make independently and the circumstances in which you’ll still need help."
        ],
        "Imagine you used to forecast how many calls a service centre would receive each week. AI now produces the forecast and recommends moving two people from email support to the phones on Monday mornings. Your manager asks you to advise on the move.",
        [
          "You know why calls peak on Mondays. What you’ve never had to weigh up is how long customers can wait for an email reply. The shift planner shows you which enquiries need a same-day response. Together you check last Monday’s figures and find you could spare one person until noon. For ",
          {
            "text": "Analysts",
            "href": "/profiles/analysts/"
          },
          ", learning to explain that trade-off can be the next step beyond forecasting."
        ],
        "Sometimes the conversation reveals that nobody has agreed how much authority you’ll have to act on an AI recommendation. Your manager needs to settle that before you can take responsibility for the result."
      ]
    },
    {
      "heading": "What will you teach a new recruit?",
      "paragraphs": [
        [
          "In a ",
          {
            "text": "study of US job adverts",
            "href": "https://hiringlab.indeed.com/2026/12/02/world-economic-forum-future-of-jobs/"
          },
          ", Indeed Hiring Lab found that by mid-2026, about 4% of adverts in occupations with the highest exposure to AI mentioned paid or on-the-job training. In the least exposed group, about 10% mentioned it. The researchers counted training in any subject and excluded retail and sales from this comparison. A candidate reading a vacancy may have little idea how much support they’ll get."
        ],
        [
          "When you ask for AI skills, applicants have to decide ",
          {
            "text": "which experience to put on their CV",
            "href": "/blog/should-you-apply-job-advert-ai-skills/"
          },
          ". Help them by saying which tasks a new colleague should be able to handle from day one. Explain what you’ll teach them once they join. Even someone who has used the same AI tool elsewhere will need to know what your organisation has authorised them to decide."
        ]
      ]
    },
    {
      "heading": "When are you ready to take over?",
      "paragraphs": [
        [
          "Agree who will work alongside you on the next assignment and ",
          {
            "text": "make time for that practice",
            "href": "/blog/ai-training-time-practise-work/"
          },
          " during the working day. If you manage the team, decide what can wait while both people do this."
        ],
        "Before your colleague gives you their view, explain what you’d do with the AI recommendation and why. If you disagree, compare the evidence each of you used. You may have missed something they know from experience. You may also have spotted a good reason to change the way the team handles the work.",
        "At the end of that conversation, agree which decisions you can now make on your own and which you’d like to work through together again."
      ]
    }
  ],
  "related": [
    "ai-changes-tasks-redefine-roles",
    "ai-training-time-practise-work"
  ],
  "sources": [
    {
      "title": "Acas, One third of employers think AI will increase productivity",
      "url": "https://www.acas.org.uk/one-third-of-employers-think-ai-will-increase-productivity",
      "date": "15 May 2025"
    },
    {
      "title": "Svenja Gudell, Indeed Hiring Lab and the World Economic Forum: Employers Are Offering More Training, but Not for Those Who May Need It Most",
      "url": "https://hiringlab.indeed.com/2026/12/02/world-economic-forum-future-of-jobs/",
      "date": "2 December 2026"
    }
  ]
},

{
  "slug": "stand-out-job-interview-ai",
  "title": "How Can You Stand Out in a Job Interview When Everyone Can Use AI?",
  "description": "How a hiring manager can assess an AI-assisted proposal and how a candidate can stand out by explaining what would change their recommendation.",
  "category": "Human Value, Skills and Leadership",
  "type": "Opinion",
  "date": "2026-12-14",
  "readTime": "3 min read",
  "intro": "You’ve used AI to help you prepare a proposal for a job interview. You’re pleased with it. Then you wonder how many other candidates will turn up with something just as good.",
  "profiles": [],
  "sections": [
    {
      "paragraphs": [
        "The hiring manager looking through those proposals has much the same problem. If several people have produced a good piece of work, who can the manager trust to make the decisions that go with the job?",
        [
          "In a ",
          {
            "text": "2026 Western Governors University survey",
            "href": "https://www.wgu.edu/content/dam/wgu-65-assets/web-sites/mvp/partner/thought-leadership/regions-2026/WGU_Workforce_Decoded_2026_Washington.pdf#page=3"
          },
          ", 66 of the 105 hiring professionals surveyed in Washington state said AI made it harder to assess candidates’ skills. About a third said AI made applications look so similar that they struggled to tell candidates apart."
        ],
        "If the job involves using AI, I’d let candidates use it for the assignment. Then I’d spend part of the interview on a decision they had to make along the way. That’s where I think a candidate has the best chance to stand out."
      ]
    },
    {
      "heading": "Which decision would you want to discuss?",
      "paragraphs": [
        [
          {
            "text": "Axios Seattle asked what jobseekers could do",
            "href": "https://www.axios.com/local/seattle/2026/12/14/seattle-tech-jobs-ai-interviews-hiring-resumes"
          },
          ". One suggestion was to try AI on a project in your field and identify where you used your own judgement."
        ],
        [
          "When you’re deciding ",
          {
            "text": "what to put on your CV",
            "href": "https://ai-era-adaptor.com/blog/should-you-apply-job-advert-ai-skills/"
          },
          ", you might choose the project with the most impressive result. For the interview, I’d go back to the point when you were least sure what to do."
        ],
        [
          "Perhaps AI gave you two perfectly reasonable options. What did you know about the people affected that made you favour one? If you had to go and find something out, explain who you asked and how their answer influenced your choice. That’s often the part of ",
          {
            "text": "an AI-assisted project",
            "href": "https://ai-era-adaptor.com/blog/show-your-value-ai-assisted-developer/"
          },
          " that’s hardest to see in the finished work."
        ],
        "You can bring that up yourself when you present your proposal. Explain the alternative you seriously considered and what would make you choose it instead. You’ve just given the interviewer a good reason to ask you more about your work."
      ]
    },
    {
      "heading": "What would you trust this person to decide?",
      "paragraphs": [
        [
          "If you’re hiring, start with a decision the successful candidate will have to make regularly. The ",
          {
            "text": "ADAPTOR Work Profiles",
            "href": "https://ai-era-adaptor.com/profiles/"
          },
          " can help you pick one. Someone who prepares a weekly report might be responsible for interpreting the figures, getting colleagues to agree on a priority, or both. Which part will you rely on them for?"
        ],
        "AI can help candidates prepare a convincing explanation of their choices too. That’s why I’d change one fact in the brief during the interview. Give everyone the same change and the same rules about using AI. Allow time for questions and listen for how the new information affects the candidate’s reasoning.",
        "Imagine a candidate has used AI to plan a software launch. You tell them only half the support team will be available. They ask when staff needed the most help during the trial. If most calls came during setup, they suggest staggering setup times so everyone can still launch on Monday.",
        "I’d give as much credit to someone who could explain why the original plan still works as to someone who spots a good reason to change it. If part of the job has to be done without AI, I’d ask candidates to demonstrate that part independently.",
        "You may walk into the interview with exactly the same recommendation as the next candidate. You can still stand out by showing the hiring manager what you had to find out before you were willing to put your name to it."
      ]
    }
  ],
  "related": [
    "how-to-ask-about-ai-job-interview",
    "which-human-skills-become-more-valuable"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "A candidate discusses a written proposal with two interviewers",
    "width": 1594,
    "height": 986
  }
},

{
  "slug": "how-teams-use-ai-for-the-same-task",
  "title": "How Does Your Team Use AI for the Same Task?",
  "description": "Use ten minutes in your next team meeting to compare how colleagues use AI for the same task and decide what to share or practise.",
  "category": "Human Value, Skills and Leadership",
  "type": "Knowledge / Advice",
  "date": "2026-12-11",
  "readTime": "3 min read",
  "intro": "Give three people the same AI tool and they may use it quite differently. For a weekly update, one person might paste their notes into a chatbot. Another might give it the team’s template. A third might learn to set up an agent that gathers the latest information and prepares a draft. If all you see is the finished update, it’s easy to miss what each person has worked out or where they still need help.",
  "profiles": [],
  "sections": [
    {
      "paragraphs": [
        "If you manage a team, set aside ten minutes in your next meeting to compare how people use AI for one task they already do. You could come away with a method someone else can use, a check everyone needs, or a skill the team wants to learn."
      ]
    },
    {
      "heading": "What colleagues might miss",
      "paragraphs": [
        [
          "In December 2026, University of Sydney researchers Kai Riemer and Sandra Peter published interim findings from interviews with more than 75 knowledge workers who use generative AI in their daily work. Some described fewer informal questions reaching colleagues. Others said using AI privately helped them prepare to ask a colleague. The researchers also heard from people who used scheduled prompts or agents to prepare recurring reports and briefings. ",
          {
            "text": "Research snapshot, section 2.2 on collaboration",
            "href": "https://plus.sydney.edu.au/sites/default/files/2026-12/leading-ai-transition-2026-snapshot.pdf#page=43"
          },
          " · ",
          {
            "text": "Section 3.4 on personal automation",
            "href": "https://plus.sydney.edu.au/sites/default/files/2026-12/leading-ai-transition-2026-snapshot.pdf#page=25"
          }
        ],
        "A quick conversation about a task can reveal how someone does it and where they get stuck. When those conversations happen less often, useful discoveries can stay with the person who made them. The colleague who built an agent might have solved the tedious part of gathering updates. The colleague using a template might have found a better way to distinguish a proposal from a decision. Both could help the team, and some people may need time or help to try either approach."
      ]
    },
    {
      "heading": "Try this in your next team meeting",
      "paragraphs": [
        "Pick a task several people do, such as preparing an update or turning meeting notes into actions. Bring one ordinary example everyone can discuss. Ask people to talk through how they did the work. They can explain their method in their own words and keep their chats private."
      ],
      "steps": [
        "Compare how people did the task. Ask two people what they gave AI, what they asked it to do, and what they checked or changed afterwards. Include someone who uses it occasionally if you can. Ask where either person could use help.",
        [
          "Choose one thing worth passing on or practising. A template might be ready to share. A check that catches a recurring mistake might be worth showing everyone. If several people want to learn how to set up an agent, pair one of them with someone who has done it and give them time to try it on an approved task. A ",
          {
            "text": "small test on a recurring assignment",
            "href": "/blog/improve-ai-workflow-first-creative-job/"
          },
          " gives them a way to see whether it helps."
        ],
        [
          "See whether someone else can use it. Agree who will try the change on the next comparable task and ",
          {
            "text": "set a date to review what happened",
            "href": "/framework/#action"
          },
          ". To see what they’ve ",
          {
            "text": "learnt from doing the work",
            "href": "/blog/ai-answer-learning-work/"
          },
          ", ask what they could do on their own and where they still needed help. See whether the new method makes the work easier while preserving the checks people rely on."
        ]
      ]
    },
    {
      "paragraphs": [
        "People will keep finding new ways to use AI as their work changes. Make room to talk about what they’re trying. When the next person takes on the task, they can start with what a colleague has already learnt."
      ]
    }
  ],
  "related": [
    "improve-ai-workflow-first-creative-job",
    "ai-answer-learning-work",
    "ai-team-collaboration-specialist-expertise"
  ],
  "heroImage": {
    "src": "/blog/how-teams-use-ai-for-the-same-task.webp",
    "alt": "Three colleagues around a table look at a printed template beside a laptop and an open notebook.",
    "width": 1440,
    "height": 811
  },
  "sources": [
    {
      "title": "Kai Riemer and Sandra Peter, Work in Progress: Leading the AI transition (Snapshot), University of Sydney",
      "url": "https://plus.sydney.edu.au/sites/default/files/2026-12/leading-ai-transition-2026-snapshot.pdf",
      "date": "December 2026"
    },
    {
      "title": "University of Sydney, announcement of the interim findings",
      "url": "https://www.sydney.edu.au/news-opinion/news/2026/12/03/making-ai-work-for-australia-will-take-experimentation.html",
      "date": "3 December 2026"
    }
  ]
},

{
  "slug": "ai-can-change-hands-on-work",
  "title": "AI Can Change All Kinds of Work. How Can You Prepare?",
  "description": "From forestry to warehouse unloading, AI can reach hands-on work through equipment. Use ADAPTOR to decide how to prepare before it reaches your workplace.",
  "category": "AI and Workplace Change",
  "type": "News reflection",
  "date": "2026-12-10",
  "readTime": "3 min read",
  "intro": "AI can change work that seems far removed from it. If you spend your shift unloading lorries, tending crops or operating machinery, AI may first reach you through a piece of equipment. It could change what you do on a normal shift and when colleagues need your judgement. It’s worth finding out what’s being tested in your line of work while you still have time to prepare.",
  "profiles": [],
  "sections": [
    {
      "paragraphs": [
        [
          "Earlier this year, a drone built by the Swedish company AirForestry cut down trees in a working forest. In a separate test, a drone went through a harvesting sequence on its own. Reporting on 7 December, Rahim Amir explained how far the equipment has come. The companies testing it want drones to use AI to choose which trees to remove while operators oversee the work. ",
          {
            "text": "TechRadar Pro’s reporting",
            "href": "https://www.techradar.com/pro/this-20-foot-drone-fells-trees-and-flies-them-out-of-the-woods-but-the-ai-that-makes-the-business-work-hasnt-left-the-test-field-yet"
          }
        ]
      ]
    },
    {
      "heading": "AI can reach a job one task at a time",
      "paragraphs": [
        [
          "Thinning a forest involves choosing which trees to remove so the ones left standing have room to grow. Cutting and carrying a selected tree is one part of the work. Choosing the tree is another. The Swedish pilot is exploring both, with a shift towards operators supervising the equipment. Skogforsk, the Swedish forestry research institute, found in a simulation that one drone was unlikely to compete economically with conventional machinery under the conditions it modelled. One operator overseeing several could change that calculation. ",
          {
            "text": "Swedish pilot announcement",
            "href": "https://www.sca.com/en/media/news/2026/thinning-from-above-with-drones/"
          },
          " · ",
          {
            "text": "Skogforsk’s study",
            "href": "https://www.skogforsk.se/english/research--results/research-notes/2024/the-potential-of-aerial-drones-for-thinning-operations/"
          }
        ],
        [
          "The pace varies with the task and the site. MIT News reported that logistics sites in the US were already using robots that combine AI and machine vision to lift boxes out of trailers. In a Spanish almond orchard, researchers tested a robot that identifies and sprays individual weeds. Its weed detection performed much worse in summer conditions, when light under the canopy was uneven. On a loading dock, AI may change who does the lifting. In an orchard, it may change where someone needs to check what the machine has missed. ",
          {
            "text": "MIT News on warehouse unloading",
            "href": "https://news.mit.edu/2025/robots-spare-warehouse-workers-heavy-lifting-1205"
          },
          " · ",
          {
            "text": "Applied Sciences orchard study",
            "href": "https://www.mdpi.com/2076-3417/16/16/7982"
          }
        ],
        [
          "You can also find yourself ",
          {
            "text": "taking on new responsibilities when other people use AI",
            "href": "/blog/ai-changes-your-job-without-using-it/"
          },
          ", even if you never touch the tool."
        ]
      ]
    },
    {
      "heading": "Prepare before the change reaches your workplace",
      "paragraphs": [
        "Imagine you work on the goods-in team at a warehouse. You’ve heard that another site is using a robot to unload trailers. Your own site is still unloading by hand. You can use the four steps of ADAPTOR to decide what’s worth doing now."
      ],
      "steps": [
        [
          "Profile. Look at what people rely on you to do during a shift. You unload boxes, check deliveries and decide what needs a closer look before it goes into stock. Start with those responsibilities when you look at the ",
          {
            "text": "ADAPTOR Work Profiles",
            "href": "/profiles/"
          },
          "."
        ],
        "Personal SWOT. You know which deliveries tend to arrive with crushed boxes or shifted loads. That’s a strength. You have little experience of how the robot flags a problem. If your site brings in similar equipment, it could reduce the time you spend lifting. It could also give you a chance to help the team work out which loads still need someone’s attention.",
        "Goals. Find out how the other site handles deliveries you’d normally inspect. That will help you decide whether learning to supervise the equipment is a useful next step.",
        "Action. Ask your shift lead if you can speak to someone who’s worked with the robot. Bring one example you know, such as a delivery with crushed boxes at the bottom of a stack. Ask who spots it, who decides how to handle it and what a colleague needs to learn to take on that responsibility. Use the answer to choose one skill to practise or a change to watch for."
      ]
    },
    {
      "paragraphs": [
        [
          "Pick one task in your own job that you assume AI is unlikely to touch. Use the ",
          {
            "text": "20-minute task audit",
            "href": "/blog/how-ai-is-changing-everyday-work/"
          },
          " to break it into steps. Find out whether anyone in your line of work is already testing a different way to do it. If they are, ask what people still need to know or decide. That gives you a place to start preparing, even if your workplace carries on as it does today. The ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " walks through the four steps in more detail."
        ]
      ]
    }
  ],
  "related": [
    "how-ai-is-changing-everyday-work",
    "ai-changes-your-job-without-using-it",
    "which-ai-skill-learn-next-role"
  ],
  "heroImage": {
    "src": "/blog/ai-hands-on-work-warehouse.webp",
    "alt": "Two warehouse workers watch a robotic arm place a box on a conveyor beside an open lorry trailer.",
    "width": 1586,
    "height": 992
  }
},

{
  "slug": "improve-ai-workflow-first-creative-job",
  "title": "How to Improve Your Team’s AI Workflow in Your First Creative Job",
  "description": "Starting your first creative job? Learn how your team uses AI, fix a recurring problem and share a change that improves quality and cuts rework.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Knowledge / Advice",
  "date": "2026-12-09",
  "readTime": "3 min read",
  "intro": "If you’re starting your first job as a writer, designer or video producer, you can make a useful contribution while you learn the team’s AI tools. Look for one mistake that keeps sending AI-assisted work back for revision. Find out why it happens, test a change and show your colleagues what worked. If they can use it on the next brief, you’ve improved how the team works.",
  "profiles": [
    "output-creators"
  ],
  "sections": [
    {
      "paragraphs": [
        [
          "In the ADAPTOR framework, ",
          {
            "text": "Output Creators",
            "href": "/profiles/output-creators/"
          },
          " make things for an audience, from campaign materials to staff training. Some industry practitioners surveyed by D&AD reported that routine junior tasks were changing or disappearing as AI entered their work. Working through a recurring problem with a reviewer gives you a chance to learn what your team considers good work and why. ",
          {
            "text": "Creative Bloq’s reporting on the D&AD survey",
            "href": "https://www.creativebloq.com/news/creative-jobs-are-changing-faster-than-students-can-prepare-for-them-a-new-report-finds"
          }
        ]
      ]
    },
    {
      "heading": "Learn where the tools earn their place",
      "paragraphs": [
        "Start with a type of work your team produces regularly. Take a recent brief and try the tool your colleagues use for it. Compare what you get with the piece they signed off. If a writing tool is good at shortening copy, for instance, check what gets lost when it compresses several conditions into one sentence. A cleaner line can quietly change who qualifies for an offer or what someone needs to do next.",
        "Before using the tool again, agree with your reviewer which parts need checking and what to check them against. A training writer can check whether a colleague can follow the steps in order. A designer adapting a campaign for a smaller screen can check whether the main message and its qualification are both still visible. Learn where the tool reliably saves you effort and where you still need source material, audience feedback or a colleague’s judgement."
      ]
    },
    {
      "heading": "Fix the next draft as well as this one",
      "paragraphs": [
        "When AI produces an unsatisfactory result, correct the piece and trace the problem back to the point where it entered the work. A missing fact may call for better source material. If the AI repeatedly merges two distinct cases, split them in the brief or handle that part yourself. Try the change on a comparable assignment and check whether it prevents the same error during review.",
        "Imagine you’re turning a returns procedure into a short training video. AI gives you a workable storyboard, but the on-screen instructions tell staff to offer an immediate replacement when some orders need a warehouse check first. You take the storyboard to the returns lead, who shows you where the routes diverge and which order details tell staff which route to follow. You put those two routes into the brief and ask AI to draft each separately. Before sign-off, a colleague uses the revised video to talk through one order of each kind. Their answers tell you whether the distinction survived the edit."
      ]
    },
    {
      "heading": "Give the team something it can use",
      "paragraphs": [
        "Show a colleague what went wrong, what you changed and where the change helped. If they make similar videos, give them the revised brief and the two cases you used to check it. Put both in the shared template once the team agrees they’re useful. If you lead the team, make time for this in the next review so people can compare results while the work is still fresh.",
        [
          "A good ",
          {
            "text": "short-term goal",
            "href": "/framework/#goals"
          },
          " for your first month is to improve one recurring assignment. On the next comparable brief, watch for the same error and compare how much time you and your reviewer spend getting the work to sign-off. Use the same quality check. If the audience gets what it needs and the team spends less time correcting the work, keep the change."
        ]
      ]
    }
  ],
  "related": [
    "output-creators-add-value-with-ai",
    "which-ai-skill-learn-next-role",
    "skills-to-keep-practising-with-ai"
  ],
  "heroImage": {
    "src": "/blog/first-creative-job-video-studio.webp",
    "alt": "Two video makers review footage of a parcel in a studio with pinned storyboards and a camera on a tripod.",
    "width": 1594,
    "height": 987
  }
},
{
  "slug": "ai-team-collaboration-specialist-expertise",
  "title": "When AI Helps Teams Do More Themselves, What Do They Need From Each Other?",
  "description": "An AI assistant helped staff handle routine questions and specialists became more widely consulted. See how teams can collaborate and specialists can adapt.",
  "category": "AI and Workplace Change",
  "type": "Knowledge / Advice",
  "date": "2026-12-08",
  "readTime": "4 min read",
  "intro": "An AI assistant that can answer routine questions might seem likely to cut down on conversations between colleagues. At one technology services firm, the opposite happened. People with access to an AI assistant reported working with more colleagues and turning to more of them for advice. Technical specialists became more sought after, even as sales staff described answering straightforward questions themselves.",
  "profiles": [],
  "sections": [
    {
      "paragraphs": [
        "That gives teams a reason to think about where they want people to work together after introducing AI. If routine preparation gets easier, colleagues have a chance to work together earlier on decisions that are expensive to reverse."
      ]
    },
    {
      "heading": "What changed when teams had access to AI",
      "paragraphs": [
        [
          "Researchers randomly assigned 42 teams at a Central European technology services firm either to receive an AI assistant connected to company knowledge or to continue as usual. The analysis followed 316 employees who answered surveys before the change and three months later. The firm’s generalists were customer-facing sales staff. Its specialists were technical product and service experts who supported them. ",
          {
            "text": "Büchsenschuss and colleagues, INSEAD working paper",
            "href": "https://sites.insead.edu/facultyresearch/research/doc.cfm?did=75355"
          }
        ],
        "Employees with AI access reported more working relationships and more connections for expert advice. Generalists and specialists saw similar increases in overall collaboration. Generalists reported larger gains in the number of projects they worked on, while specialists saw a larger rise in the number of colleagues who named them as sources of expert advice.",
        "The researchers also interviewed seven generalists and six specialists. Generalists described resolving simpler requests on their own and involving colleagues in more complex projects. Specialists said AI helped them assemble information and prepare better answers. Some described colleagues returning for their advice. At this firm, easier access to information went together with wider use of specialist expertise."
      ]
    },
    {
      "heading": "Decide where working together will improve the result",
      "paragraphs": [
        "When introducing AI, start with a decision your team makes regularly and ask when specialist input can still change it. In customer-facing work, that might be the point before someone commits to a delivery date or a technical option. If generalists can use AI to assemble the relevant facts sooner, bring in specialists while there are still options to weigh. Waiting until a proposal is ready for sign-off leaves less room to act on what they find.",
        "Give both groups a say in setting that boundary. Generalists know which customer questions keep coming up. Specialists know which conditions can make a standard answer unsuitable. Together they can agree which answers people can use from current guidance, which cases call for a discussion, and who will record a decision that the next person can reuse. When an exception keeps recurring, use what the team learns to improve the guidance or reconsider where the decision sits.",
        "Manage expectations as the work changes. Fewer routine questions can free up time while new projects draw more heavily on specialist judgement. Look at where advice changed a decision or prevented rework, and how much time it took. That gives you a better basis for setting workload expectations than counting how many questions AI answered."
      ]
    },
    {
      "heading": "Use ADAPTOR to decide where to deepen your expertise",
      "paragraphs": [
        "If you’re a specialist, look at what colleagues still ask you to do once they have found the standard answer. They may need you to interpret conflicting evidence, weigh a trade-off or tell them what they can safely commit to. Those requests give you something concrete to work with when deciding where to develop.",
        [
          "Start with the work in your ",
          {
            "text": "ADAPTOR Profile",
            "href": "/framework/#profile"
          },
          ". Take a few recent requests and ask what changed because you got involved. Then use a ",
          {
            "text": "personal SWOT",
            "href": "/framework/#personal-swot"
          },
          " to connect what you’ve observed to a development choice. A Strength might be recognising a technical dependency that changes what the team can promise. A Threat might be that colleagues increasingly use AI to retrieve the standard advice that once accounted for much of your work. An Opportunity might be to get involved earlier in evaluating options, while the team can still change course."
        ],
        [
          "Turn one of those observations into a ",
          {
            "text": "short-term goal",
            "href": "/framework/#goals"
          },
          ". If colleagues repeatedly come to you too late to change a commitment, aim to help them assess the important trade-offs earlier. Over the next month, join the early review of a few live decisions. Keep track of which options your input changed, which commitments it helped the team make with confidence, and where you needed knowledge you didn’t yet have. Use that evidence to decide which part of your expertise to develop next."
        ]
      ]
    }
  ],
  "related": [
    "when-ai-produces-more-can-your-team-finish-more",
    "which-human-skills-become-more-valuable"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues discussing a document around a table",
    "width": 1594,
    "height": 986
  }
},
{
  "slug": "when-ai-adds-stress-at-work",
  "title": "What to Do When AI Adds Stress to Your Working Day",
  "description": "If AI adds pressure through tighter schedules, more reviews or extra checks, use ADAPTOR to show what changed and agree a manageable next step.",
  "category": "AI and Workplace Change",
  "type": "Knowledge / Advice",
  "date": "2026-12-07",
  "readTime": "4 min read",
  "intro": "AI can make one part of your job quicker and still leave you more stretched by the end of the day. A queue fills faster than you can clear it. You’re asked to review more drafts between meetings. A recommendation looks ready to use, but you still have to check it against the original records. When that work starts spilling into breaks or evenings, take one recent example to your manager and agree what needs to change.",
  "profiles": [],
  "sections": [
    {
      "paragraphs": [
        [
          "In an eight-month study at one US technology company, Berkeley Haas researchers Aruna Ranganathan and Xingqi Maggie Ye observed employees taking on a wider range of tasks and working through breaks or into the evening. Eurofound’s December paper highlights another way pressure can build. In its analysis of EU employee survey responses from 2024, people who reported that software allocated their tasks, set their hours or monitored their performance were more likely to report high demands and job strain. That survey covered workplace software broadly. ",
          {
            "text": "Berkeley Haas researcher interview",
            "href": "https://newsroom.haas.berkeley.edu/ai-promised-to-free-up-workers-time-uc-berkeley-haas-researchers-found-the-opposite/"
          },
          " · ",
          {
            "text": "Eurofound’s December paper",
            "href": "https://www.eurofound.europa.eu/en/publications/all/how-climate-change-digital-transformation-and-demographic-change-are-transforming-work-background-paper"
          },
          " · ",
          {
            "text": "Underlying Eurofound survey analysis",
            "href": "https://assets.eurofound.europa.eu/f/279033/x/40f203da0f/ef26019en.pdf"
          }
        ],
        [
          "Our earlier article on ",
          {
            "text": "what a team can actually finish when AI produces more",
            "href": "/blog/when-ai-produces-more-can-your-team-finish-more/"
          },
          " looked at the work from request to delivery. From your side, the question is what you need to do the work well and still have time to recover."
        ]
      ]
    },
    {
      "heading": "Find where the pressure comes from",
      "paragraphs": [
        [
          "Use the ",
          {
            "text": "Profile step",
            "href": "/framework/#profile"
          },
          " to identify a result people rely on you to deliver. Think of a recent day when you struggled to deliver it alongside everything else. Pick the change that made the biggest difference."
        ]
      ],
      "bullets": [
        "A tighter schedule or a fuller queue. If the new plan repeatedly leaves several hard jobs due at once, show where those deadlines collide. Ask your manager to decide what comes first and what can move.",
        "More to review. If colleagues can generate several versions of a document and each lands with you for comments, ask them to agree which version needs a decision. If you can control when you handle routine reviews, group them into a block of time so every new draft doesn’t interrupt work already in progress.",
        "Extra validation. If an AI summary or recommendation needs to be checked against original records, show what the check involves and why it matters. Ask for the source records at handover, time to check them and someone to resolve any conflict you can’t settle."
      ]
    },
    {
      "paragraphs": [
        "Start with what you already know from doing the work. One example may give your manager enough to act. If you need to show a pattern, use a few comparable cases from your normal work records."
      ]
    },
    {
      "heading": "Use your SWOT to turn a concern into a request",
      "paragraphs": [
        [
          "In a ",
          {
            "text": "personal AI-Era SWOT",
            "href": "/framework/#personal-swot"
          },
          ", a threat could be a turnaround target that assumes AI has removed work you still have to do. A strength could be knowing which discrepancies change a decision and how to resolve them. Put the two together. Your first goal might be to complete the necessary checks within normal hours while keeping urgent work on time."
        ],
        "Tell your manager what changed, what it now takes to get the work right and what you want to try. For example, imagine your team uses AI to draft case summaries."
      ]
    },
    {
      "callout": true,
      "paragraphs": [
        "“The summaries arrive faster now, but I’m still tracing the figures back to the case records before I sign off. Twice this week that meant finishing after hours. Could we send the records with each summary and agree which cases I should prioritise when several arrive together? Let’s check next Friday whether I’m getting the urgent cases through within my normal hours.”"
      ]
    },
    {
      "paragraphs": [
        "If your manager can’t change the tool, ask who can and agree what can change in the meantime. If colleagues are feeling the same pressure, bring a couple of examples together. Raise concerns affecting your health or safety promptly through the appropriate workplace channel."
      ]
    },
    {
      "heading": "Check whether the change gives you some breathing room",
      "paragraphs": [
        "At the review, look at whether you had time to do the work properly, take your breaks and finish within your usual hours. Ask your manager to check whether the change gave colleagues more work or left important cases waiting. If it did, agree how to adjust the plan.",
        "Once the workload is manageable, you may spot an opportunity worth pursuing. If your checks keep uncovering the same avoidable problem, ask for time to help improve how colleagues prepare the work for review. If your changes help colleagues spot the problem earlier, you have an example of how your judgement improved the work."
      ]
    }
  ],
  "related": [
    "when-ai-produces-more-can-your-team-finish-more",
    "when-ai-makes-work-more-complex"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues talking beside an office whiteboard",
    "width": 1594,
    "height": 986
  }
},

{
  "slug": "output-creators-add-value-with-ai",
  "title": "How Can Output Creators Add Value When AI Produces Good Work Quickly?",
  "description": "When AI can produce polished creative work quickly, see how writers, designers and art directors can show what their judgement changes for the audience.",
  "category": "AI Job News and Current Affairs",
  "type": "News reflection",
  "date": "2026-12-04",
  "readTime": "3 min read",
  "intro": "Beijing comedian Jin Yu once spent weeks making his AI videos look more realistic. Then a new model made it easier to get a similar result. In its 3 December report on AI and entertainment in China, the Associated Press describes a different problem Jin still has to solve. His virtual performer can deliver his material, but stressing the wrong word or holding a pause too long can make the joke fall flat.",
  "profiles": [
    "output-creators"
  ],
  "sections": [
    {
      "paragraphs": [
        [
          "The same report describes a Beijing music studio that shifted to producing virtual singers and laid off about half its staff. The team that remained still selected tracks for refinement and decided how to present the performers on different platforms. ",
          {
            "text": "Read the Associated Press report",
            "href": "https://apnews.com/article/china-ai-entertainment-creators-4b82f29ade9183351204c32c98bfea09"
          },
          "."
        ],
        "When a client or an in-house team can generate polished material, they have a real alternative to commissioning some of the production work.",
        [
          "For writers, designers and other ",
          {
            "text": "Output Creators",
            "href": "/profiles/output-creators/"
          },
          ", I’d make the creative judgement behind the work part of what people hire you for. Jin can hear where a pause gives the audience time to guess the punchline. A good editor or designer makes comparable decisions about what people notice first, what they believe and what they remember. When AI makes it cheap to produce several convincing versions, the creator can use them to test a decision that affects the result."
        ]
      ]
    },
    {
      "heading": "Make the promise visible",
      "paragraphs": [
        "Imagine a retailer launching a coat repair service. Its marketing team uses AI to produce several elegant ads. They show beautifully restored coats and promise to make a favourite coat look new again. The point is easy to grasp, but the repair team says some mends will remain visible. The ads could win bookings by promising a finish the service can only sometimes deliver.",
        "An art director looks at photos from actual repairs. The most convincing detail is the way a worn cuff keeps the shape and colour of the rest of the coat after the fabric is repaired. She photographs the same cuff before and after, in the same light. She leaves the stitch line visible and puts the two close-ups side by side. For the short video, she holds the shot long enough to see how the cuff bends when someone puts the coat on. The copy invites customers to keep wearing a coat they already love. Each decision helps the customer picture a repair on their own coat.",
        "She uses the AI mock-ups to try different layouts and openings. Before committing to one, she shows a few customers two treatments and asks what they think their own repair would look like. If people still expect every mend to disappear, she changes the image or wording before the campaign goes out. After launch, the retailer can watch for bookings that turn into repairs and for enquiries from customers who expected a different finish."
      ]
    },
    {
      "heading": "Show what your judgement changed",
      "paragraphs": [
        "Bring one creative decision into the discussion when you present the work. Show the two versions, explain the expectation each creates and share what you learned from the people who saw them. If you manage a creative team, give the creator access to real work samples and customer feedback while there is still time to change the direction.",
        [
          "The next time you ",
          {
            "text": "choose a skill to practise",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          ", start with a decision like that. It might be which image makes a claim believable, which line gives an offer its character or where a story needs a beat to land. The evidence you want is a change in what the audience understands, expects or does."
        ]
      ]
    }
  ],
  "related": [
    "which-human-skills-become-more-valuable",
    "ai-freelance-services-personal-swot"
  ],
  "heroImage": {
    "src": "/work-profiles/output-creators.jpg",
    "alt": "Illustrated design desk with storyboards, layout sketches and colour swatches",
    "width": 1254,
    "height": 1254
  }
},
{
  "slug": "agree-ai-human-responsibility-at-work",
  "title": "Before AI Changes Your Work, What Should Workers Ask to Put in Writing?",
  "description": "Agree where AI can assist and which decisions people own before a workplace pilot starts. A newsroom example shows why the boundary matters and when to revisit it.",
  "category": "AI Policy, Risk and Workplace Culture",
  "type": "Opinion",
  "date": "2026-12-03",
  "readTime": "2 min read",
  "intro": [
    "In 2025, editorial and publishing staff at The New Republic ratified a contract that drew a line around how they could use generative AI. According to the NewsGuild, staff covered by the agreement could use AI to assist with editorial work, while people would remain responsible for creating it in the first place. ",
    {
      "text": "Read the NewsGuild’s account",
      "href": "https://newsguild.org/guild-members-are-winning-strong-protections-from-employer-pushed-ai/"
    },
    "."
  ],
  "profiles": [],
  "sections": [
    {
      "paragraphs": [
        [
          "The clause is one example of what workers have secured through collective bargaining. In a brief published on 30 November 2026, the US Economic Policy Institute describes agreements on advance notice, retraining and limits on monitoring. ",
          {
            "text": "Read the Economic Policy Institute brief",
            "href": "https://www.epi.org/publication/strengthening-collective-bargaining-to-protect-workers-from-ai/"
          },
          "."
        ]
      ]
    },
    {
      "heading": "Why the boundary matters",
      "paragraphs": [
        "If your team is about to try AI, I’d agree who makes the first judgement that shapes the work. When the pilot brief says only that a person will review the result, that person may first see the work after AI has already decided what to include and how to frame it.",
        "Think about a story due by the end of the day. A reporter might have time to check every claim in the draft. Finding out what was left out could take another interview. If the gap goes unnoticed, the story can give readers a misleading picture even when every claim in it is accurate. If the reporter catches the gap late, the team may have to reopen work it thought was nearly finished."
      ]
    },
    {
      "heading": "Agree the boundary before the pilot",
      "paragraphs": [
        "Discuss one proposed use with the people who do the work. Ask which decision needs their judgement before the work can move on. Put that decision and the permitted AI task in the pilot brief. Agree it once so people can use AI within that scope during the pilot. Revisit it when a proposed change would shift who makes the decision.",
        "Imagine an editor proposes using AI to turn interview notes into first drafts. The reporters explain that choosing the angle helps them decide which leads to follow up. They want to make that choice while they are still reporting. They agree with the editor that AI can organise interview notes and flag related passages. The reporter chooses the angle and writes the first draft. They write that division into the pilot brief. If the editor later wants AI to draft a story, the team will discuss that change first.",
        "If you’re discussing an AI pilot with your manager or staff representative, bring one piece of work you know well. Ask, “What can AI do here, which decision should stay with the person doing the work, and what change would bring us back to discuss it?” Ask for the answer to go in the pilot brief. That gives everyone something to refer to when the next use is proposed."
      ]
    }
  ],
  "related": [
    "how-employers-should-talk-about-ai",
    "staff-challenge-ai-decisions-work"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues discussing their work beside a whiteboard",
    "width": 1594,
    "height": 986
  }
},
  {
  "slug": "when-ai-produces-more-can-your-team-finish-more",
  "title": "When AI Produces More, Can Your Team Finish More?",
  "description": "When AI produces drafts faster than people can approve them, find the review bottleneck and test whether a redesigned workflow helps the team finish more.",
  "category": "AI and Workplace Change",
  "type": "Knowledge / Advice",
  "date": "2026-12-01",
  "readTime": "4 min read",
  "intro": "AI can produce drafts faster than a team can check and approve them. When more work arrives at review than people can clear, the queue grows. A manager who sees output rising may expect more work to reach customers each week. The people checking it may already be staying late to keep deliveries on schedule.",
  "profiles": [],
  "sections": [
    {
      "paragraphs": [
        [
          "If you are still finding where work starts waiting, first ",
          {
            "text": "trace one workflow from request to completion",
            "href": "/blog/where-work-goes-when-ai-speeds-up-a-task/"
          },
          "."
        ]
      ]
    },
    {
      "paragraphs": [
        [
          "In LeadDev’s 2026 survey of 377 engineers and engineering leaders, half said the number of proposed code changes per developer rose by at least 25% after their organisation adopted AI coding tools. The report says that “45% of respondents say code review capacity has become the biggest bottleneck in their software delivery process since AI adoption.” ",
          {
            "text": "LeadDev, The AI Code Review Report 2026, p. 8",
            "href": "https://leaddev.com/wp-content/uploads/2026/11/FINALL-AI-Code-Review-Report-2026.pdf#page=8"
          },
          "."
        ],
        "My view is that the team should use the time AI frees up to improve the step that limits what it can deliver. If that step is review, find out what makes a decision take so long. Then change what arrives for review, who can make the decision or how much time they have to make it."
      ]
    },
    {
      "heading": "Find out why work is waiting",
      "paragraphs": [
        [
          "Pick one recurring workflow and agree what counts as finished. If the work is a customer claim, completion means the customer has received a decision. Count how many cases reach that point in a week and look at where the open ones are waiting. That gives you the flow rate for the whole process and shows where to investigate. ",
          {
            "text": "See how to trace where work goes when AI speeds up one step",
            "href": "/blog/where-work-goes-when-ai-speeds-up-a-task/"
          },
          "."
        ],
        "Look at a few cases that have been waiting and talk to the people who clear them. Are they chasing evidence they need to check the AI’s recommendation? Are straightforward cases waiting for the same specialist as disputed ones? Or are reviewers running out of time even when cases arrive ready for a decision? Each calls for a different change."
      ]
    },
    {
      "heading": "Make it easier for work to get through review",
      "bullets": [
        "Give reviewers the evidence they need. If they spend time searching for records or sending drafts back, change the handover. Link the source records when a case is opened and give the AI the same evidence the reviewer will use. Ask for the relevant records to appear alongside the recommendation. When a required record is missing, send the case to someone who can obtain it before it joins the approval queue. Check whether assembling evidence this way reduces the total time people spend gathering and checking it.",
        "Give routine decisions a clear path. If one specialist handles every case, agree which decisions trained colleagues can make under existing rules. Set out the checks they must complete and the conditions that require escalation. Keep the specialist available for cases where the evidence conflicts, the rules are unclear or the consequences warrant closer review.",
        "Use some of the saved time where it helps delivery. If cases are ready, decision rights are clear and review still falls behind, consider using part of the time freed up by drafting to train another reviewer or protect time for existing reviewers. Feed work into review at a pace the team can handle while you make the change and keep track of what is waiting upstream."
      ]
    },
    {
      "paragraphs": [
        "Imagine a wholesaler using AI to draft recommendations on claims for missing goods. It prepares 100 recommendations a week, up from 80, while staff still resolve about 80. Reviewers often have to find the signed delivery note before they can tell whether a box was missing or due in a separate shipment. The team changes how it takes in claims so the order and delivery note are linked before drafting. Authorised staff can then check and decide straightforward claims with the records in front of them. A specialist takes cases where the delivery note conflicts with what the customer was promised. The trial tests whether fewer searches and fewer routine cases in the specialist’s queue give the team time to resolve more claims."
      ]
    },
    {
      "heading": "Check what the change delivers",
      "paragraphs": [
        "Compare a few weeks of similar demand, case mix and staffing. Track completed work per week, how long people wait, how many decisions need correcting and total staff hours, including overtime. Look at open cases from the moment they come in so that waiting for evidence still counts.",
        "Raise the delivery target once the team consistently finishes more work within normal hours and quality holds. If the changes free staff time but a queue now forms at another step, use the same checks there before sending more work through the process."
      ]
    },
    {
      "heading": "Source",
      "bullets": [
        [
          "LeadDev, ",
          {
            "text": "The AI Code Review Report 2026",
            "href": "https://leaddev.com/wp-content/uploads/2026/11/FINALL-AI-Code-Review-Report-2026.pdf"
          },
          ", November 2026. See the delivery bottleneck section and methodology."
        ]
      ]
    }
  ],
  "related": [
    "where-work-goes-when-ai-speeds-up-a-task",
    "realistic-expectations-ai-productivity"
  ],
  "heroImage": {
    "src": "/everyday-work-audit.webp",
    "alt": "A professional sketches a workflow diagram beside a laptop",
    "width": 1594,
    "height": 986
  },
  "updatedDate": "2026-12-04",
  "updateNote": "Linked to the guide for measuring work from request to completion."
},

{
  "slug": "ai-changes-your-job-without-using-it",
  "title": "Can AI Change Your Job Even If You Never Use It?",
  "description": "Other people’s AI use can change what lands on your desk. Spot a new responsibility and clarify what you’re expected to check or decide.",
  "category": "AI and Workplace Change",
  "type": "Knowledge / Advice",
  "date": "2026-11-30",
  "readTime": "3 min read",
  "intro": "Some teachers who had never used an AI chatbot took on extra work when their students started using one. Alongside marking and giving feedback, they had to work out how to respond to AI use in assignments.",
  "profiles": [
    "analysts"
  ],
  "sections": [
    {
      "paragraphs": [
        [
          "In late 2024, Anders Humlum and Emilie Vestergaard surveyed about 25,000 Danish workers across 11 occupations where AI chatbots could affect everyday tasks. About 4% of respondents who had never used a chatbot reported new work arising from the tools. Among teachers who had never used one, the figure was about 10%. The researchers found little change in recorded pay or hours linked to chatbot use in the first two years after ChatGPT’s launch. Some workers were already doing different things in those hours. ",
          {
            "text": "Read the researchers’ account at Brookings",
            "href": "https://www.brookings.edu/articles/still-waters-rapid-currents-early-labor-market-transformation-under-generative-ai/"
          },
          "."
        ],
        "If you’re wondering whether something similar is happening in your job, look at what other people now send you and what they expect you to do with it."
      ]
    },
    {
      "heading": "What are you being asked to check now?",
      "paragraphs": [
        "Imagine you check the figures in a monthly customer service report. You compare them with the dashboard and pass them to the service lead. She writes the commentary and explains any unusual changes to your manager. If the manager wants to know why customers waited longer, he asks her.",
        "Then your reporting team starts using AI to draft the commentary from the dashboard. The figures and explanations now come to you together, and your manager asks you to sign off the whole report. One month, the figures show that customers waited longer and the commentary blames staff shortages. Your manager is about to decide where to put extra staff next month.",
        "The waiting-time figure matches the dashboard. To check the explanation, you ask the service lead what happened. She tells you the team took over cases from another queue that had already been waiting days for a reply. You check when those cases first came in and compare waiting times for new requests across the two months. New requests were answered about as quickly as the month before. You agree with the service lead to show the transferred cases separately so your manager can see what drove the rise.",
        [
          "You used to sign off the figures. Now you’re also being asked to investigate what caused them to change and stand behind the explanation. That’s a different responsibility, and it draws on the judgement ",
          {
            "text": "Analysts",
            "href": "/profiles/analysts/"
          },
          " bring to decisions about what the figures mean."
        ]
      ]
    },
    {
      "heading": "Make the extra work visible",
      "paragraphs": [
        "If a request like this keeps coming back, bring one example to your next conversation with the person who relies on your work. Say what you used to check, what you’re now being asked to confirm and what you needed to find out. If the extra work is squeezing another duty, ask which should take priority.",
        [
          "For a broader look at where your work is changing, try the ",
          {
            "text": "20-minute task audit",
            "href": "/blog/how-ai-is-changing-everyday-work/"
          },
          ". If you already know where the extra work is arriving, start with the next handover. Here’s how you could ask for what you need in the reporting example."
        ],
        "“I can still check the figures against the dashboard. If I’m also signing off the explanations, can we agree who’ll check what happened with the service team before the report comes to me?”"
      ]
    },
    {
      "heading": "Source",
      "bullets": [
        [
          "Anders Humlum and Emilie Vestergaard, ",
          {
            "text": "Still Waters, Rapid Currents: Early Labor Market Transformation Under Generative AI",
            "href": "https://www.brookings.edu/articles/still-waters-rapid-currents-early-labor-market-transformation-under-generative-ai/"
          },
          ", Brookings, 6 October 2026. See also the ",
          {
            "text": "underlying NBER working paper",
            "href": "https://www.nber.org/papers/w33777"
          },
          ", revised March 2026."
        ]
      ]
    }
  ],
  "related": [
    "how-ai-is-changing-everyday-work",
    "where-work-goes-when-ai-speeds-up-a-task"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues at a table discussing a document",
    "width": 1594,
    "height": 986
  }
},

{
  "slug": "ai-assisted-work-promotion",
  "title": "Your Employer Encourages AI. Will AI-Assisted Work Count Towards Promotion?",
  "description": "Preparing for promotion? Show what AI helped with, which decisions you made and how your work demonstrates readiness for more responsibility.",
  "category": "Human Value, Skills and Leadership",
  "type": "Coaching",
  "date": "2026-11-26",
  "readTime": "3 min read",
  "profiles": [
    "team-coordinators"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues talking beside a whiteboard",
    "width": 1594,
    "height": 986
  },
  "intro": "You’ve just finished a project you’d like to bring up in your promotion review. AI helped with some of the work, and you’re wondering how much the result says about what you can do. Start with one decision you were responsible for. What changed because of how you handled it?",
  "sections": [
    {
      "paragraphs": [
        [
          "In a November 2026 BSI poll of 1,287 business leaders across nine markets, 81% said they used AI to work more efficiently. In the same poll, 42% said receiving AI-generated material would make them less likely to promote the sender. The survey result leaves open how much AI involvement those leaders had in mind. When you bring an example to your review, describe what you asked the tool to do and what you did with its answer. ",
          {
            "text": "Read the BSI report",
            "href": "https://www.bsigroup.com/siteassets/pdf/en/insights-and-media/insights/white-papers/gl-grp-cross-thght-nss-hsw-mpd-mp-humanbydesignthrivingintheaiworkforce-0026.pdf#page=15"
          },
          "."
        ]
      ]
    },
    {
      "heading": "Show the decision behind the finished work",
      "paragraphs": [
        "Imagine you coordinate deliveries and want to move into a team lead role. A supplier offers to send an entire shipment on Thursday at a lower cost. You use AI to compare the cost and warehouse capacity for the proposed schedules. The Thursday delivery is cheaper and fits the warehouse schedule. When you check with the account manager, you find that two customers have been promised stock by Wednesday morning. That commitment was missing from the information the tool had.",
        "You agree with the account manager which orders need to keep their original dates. You ask the supplier to send enough stock for those orders on Tuesday and put the rest on Thursday’s shipment. Once the supplier agrees, you check the new plan against the order quantities and the warehouse’s available slots. The two customers keep their Wednesday delivery and most of the stock travels on the lower-cost shipment.",
        [
          "The schedule shows where the stock went. In the promotion conversation, explain why you split the shipment, who had to agree and how you checked that the plan would work. Working through conflicting priorities like these is part of the job for ",
          {
            "text": "Team Coordinators",
            "href": "/profiles/team-coordinators/"
          },
          "."
        ]
      ]
    },
    {
      "heading": "Find out what the example counts towards",
      "paragraphs": [
        [
          "Pick a criterion for the role you want and see how closely your example fits. The split shipment could show you’re ready to make decisions that affect several teams. If the role also calls for building schedules independently, you may already have a different example that demonstrates that skill. ",
          {
            "text": "Read more about discussing progression when AI changes your work",
            "href": "/blog/ai-job-change-career-progression/"
          },
          "."
        ],
        "If you can discuss your case before the formal review, bring one example to the person who’ll assess it. Ask them to apply the criterion to the work you’ve shown them.",
        "“Which part of this shows I’m ready for more responsibility, and what would you still need to see?”"
      ]
    }
  ],
  "related": [
    "ai-job-change-career-progression",
    "which-human-skills-become-more-valuable"
  ],
  "sources": [
    {
      "title": "BSI, Human by Design: Thriving in the AI Workforce",
      "url": "https://www.bsigroup.com/siteassets/pdf/en/insights-and-media/insights/white-papers/gl-grp-cross-thght-nss-hsw-mpd-mp-humanbydesignthrivingintheaiworkforce-0026.pdf",
      "date": "November 2026, section 5"
    }
  ]
},

{
  "slug": "ai-coding-assistants-junior-tech-hiring",
  "title": "Which Junior Tech Jobs Did AI Coding Assistants Change?",
  "description": "A study of early GitHub Copilot adoption found that hiring slowed most in junior technical roles where writing and testing code made up more of the job.",
  "category": "AI Job News and Current Affairs",
  "type": "News reflection",
  "date": "2026-11-25",
  "readTime": "3 min read",
  "profiles": [
    "digital-builders"
  ],
  "heroImage": {
    "src": "/job-risk-reflection.webp",
    "alt": "A person holding a notebook where two paths diverge",
    "width": 1594,
    "height": 987
  },
  "intro": "A company can hire fewer junior developers and still have roughly the same number of people in its technical teams a year later. For someone trying to get their first job, those two figures tell very different stories.",
  "sections": [
    {
      "paragraphs": [
        [
          "In a working paper posted on 23 November 2026, Lindsey Raymond and Eleanor Dillon examined early adoption of GitHub Copilot across 5,414 multinational firms. Hiring slowed most in junior roles where writing, testing and debugging code made up more of the job. Across the technical workforce, the researchers found no clear change in headcount or in the number of people leaving over the first year. ",
          {
            "text": "Read the working paper",
            "href": "https://arxiv.org/html/2611.31083v1"
          },
          "."
        ]
      ]
    },
    {
      "heading": "Where the slowdown showed up",
      "paragraphs": [
        "The researchers compared eight kinds of technical work. They used descriptions of jobs that began before Copilot’s enterprise launch to estimate how much each role involved tasks the tool could assist with, such as writing, testing and debugging code.",
        "Software engineering and application development were among the most coding-intensive roles in the sample. Systems and infrastructure engineering ranked lower. Coding could still be part of those jobs, alongside responsibilities such as designing systems or keeping them running. The researchers found a stronger slowdown in junior hiring as roles became more coding-intensive. There was no clear decline in less coding-intensive junior roles and no comparable pattern by coding intensity among experienced hires.",
        [
          "The authors suggest that how teams assign work could help explain the pattern. A junior engineer might be asked to implement a change that someone else has already specified and can check on its own. An experienced engineer might write code as part of deciding how several services should fit together, then coordinate the change with the teams that run them. For ",
          {
            "text": "Digital Builders",
            "href": "/profiles/digital-builders/"
          },
          ", the first task is easier to hand to a coding assistant because the team has already made many of the decisions it depends on."
        ]
      ]
    },
    {
      "heading": "How the researchers accounted for a wider downturn",
      "paragraphs": [
        "Technical hiring in the sample had already begun falling before Copilot’s enterprise launch in January 2023. The researchers used a feature of enterprise purchasing to estimate the tool’s effect. Firms had agreed the dates of their regular GitHub contract reviews before the launch, and those reviews made it easier to buy the new tool. The authors compared firms whose scheduled reviews came earlier with firms still waiting for theirs. They found no comparable slowdown after contract reviews held before the launch.",
        "When a company says it is still hiring engineers, I’d ask where those hires are going. Even a total for new software engineers can hide a shift if it counts experienced recruits and beginners together. The figures that tell you most about the way in are junior hires broken down by the work they were hired to do."
      ]
    }
  ],
  "related": [
    "anthropic-junior-hiring-ai-entry-level-work",
    "show-your-value-ai-assisted-developer"
  ],
  "sources": [
    {
      "title": "Lindsey Raymond and Eleanor Dillon, AI-Assisted Programming and Labor Demand",
      "url": "https://arxiv.org/abs/2611.31083",
      "date": "working paper dated 6 November 2026 and posted to arXiv on 23 November 2026"
    }
  ]
},
{
  "slug": "should-you-apply-job-advert-ai-skills",
  "title": "AI Skills on Your CV: What to Write When a Job Advert Asks for AI Skills",
  "description": "Read what a job advert asks you to do with AI, then tailor your CV and cover letter and prepare for the interview.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Knowledge / Advice",
  "date": "2026-11-24",
  "readTime": "4 min read",
  "heroImage": {
    "src": "/blog/ai-skills-cv-hero.webp",
    "alt": "A job applicant compares a CV draft with notes from a work project",
    "width": 1440,
    "height": 901
  },
  "intro": "The job sounds like a good fit until you reach ‘AI skills desirable’. If you meet the main requirements, use the advertised duties to decide what to put on your CV. A good example of how you’ve done similar work gives the employer something concrete to assess.",
  "profiles": [
    "analysts"
  ],
  "sections": [
    {
      "paragraphs": [
        [
          "In a September 2026 analysis of US National Labor Exchange postings, Minnesota’s employment department found that 68% of the AI keyword mentions it counted in its April sample were general terms. When the wording is that broad, look elsewhere in the advert for what the person is expected to deliver. ",
          {
            "text": "Read the analysis",
            "href": "https://mn.gov/deed/newscenter/publications/trends/september-2026/ai-job-postings.jsp"
          },
          "."
        ]
      ]
    },
    {
      "heading": "Read the duties before you decide",
      "paragraphs": [
        "Imagine two adverts for customer insights roles. One asks for familiarity with AI and lists analysing customer feedback and recommending service improvements. The other makes testing and maintaining an AI workflow for classifying feedback an essential duty.",
        "For the first, evidence that you can turn customer feedback into a sound recommendation is a good place to start. For the second, look for evidence that you can test how a system classifies new cases, investigate errors and keep it working as the feedback changes. If your experience is mainly in analysis and you’ve never been responsible for a workflow like that, the first vacancy is a better use of your application time."
      ]
    },
    {
      "heading": "Put the relevant work on your CV",
      "paragraphs": [
        [
          "Suppose you’re applying for the first role. A useful example for ",
          {
            "text": "Analysts",
            "href": "/profiles/analysts/"
          },
          " would show what AI helped with and where your judgement changed the result. Imagine you used AI to group customer comments. Its first pass put complaints about late deliveries and missing updates in the same category. You checked the comments against order records and asked the service team when customers were told their order was on its way. Some orders had arrived on time, but the first update had come so close to delivery that customers couldn’t plan around it."
        ],
        "You worked with the service team to trial confirming delivery windows a day earlier and tracked how often customers chased an update. Calls asking for an update were 40% lower per order during the two-week trial than in the previous two weeks.",
        "Lead with that result on your CV, then show how you got there."
      ]
    },
    {
      "callout": true,
      "heading": "A CV line you can adapt",
      "paragraphs": [
        "Lead with what changed and quantify it if you can explain the measure. Name what AI helped with, what you checked or decided, and who benefited.",
        "Helped reduce delivery update calls per order by 40% in a two-week trial. Used AI to group customer feedback, checked it against order records and worked with the service team to confirm delivery windows earlier."
      ]
    },
    {
      "paragraphs": [
        "Use a figure you can explain if asked how you measured it. If you only tracked the change you delivered, describe that. For example, you might have introduced earlier confirmations on one delivery route while the team was still collecting call data.",
        "If you’re writing a cover letter, use the same example to explain what led you to make the change. ‘Your team is looking for someone who can turn customer feedback into service improvements. When I checked an AI-assisted analysis against order records, I found that customers were chasing updates even when deliveries were on time. I worked with the service team to send confirmations earlier and tracked how often customers still needed to call.’",
        [
          "If your closest example involved no AI, use it for the duty it demonstrates. You might show how you checked an apparent pattern in customer feedback before recommending a change. If you’ve only used AI on a ",
          {
            "text": "practice project",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          ", describe it as a practice project and be specific about what you did with it."
        ]
      ]
    },
    {
      "heading": "If you get an interview, ask what the advert left open",
      "paragraphs": [
        "Prepare to explain the example you put on your CV. In the feedback case, be ready to say why the AI’s first grouping mattered, what you checked and how you measured the change in calls. If the interviewer asks how you’d handle an AI-assisted analysis you haven’t done before, explain what you’d check before using the output to make a recommendation.",
        [
          "Use your own question to find out what experience the employer expects. ‘Could you give me an example of where this role uses AI, and what you’d expect me to handle independently in my first month?’ If they describe a workflow you would be expected to run, ask who investigates errors and changes the workflow when they recur. That will help you judge how much of the role you could take on straight away. ",
          {
            "text": "More questions to ask about AI in a job interview",
            "href": "/blog/how-to-ask-about-ai-job-interview/"
          },
          "."
        ],
        "Before you submit, read the most relevant line of your CV against the advert. Could someone reading it tell what improved and what you did to make that happen? If AI helped, name the part it played."
      ]
    }
  ],
  "related": [
    "how-to-ask-about-ai-job-interview",
    "which-ai-skill-learn-next-role"
  ],
  "sources": [
    {
      "title": "Tristan Tully and Oriane Casale, Artificial Intelligence Mentions in Job Postings",
      "url": "https://mn.gov/deed/newscenter/publications/trends/september-2026/ai-job-postings.jsp",
      "date": "Minnesota Department of Employment and Economic Development, September 2026"
    }
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Made the CV structure and worked example easier to find."
},

{
  "slug": "where-work-goes-when-ai-speeds-up-a-task",
  "title": "Where Does the Work Go When AI Speeds Up a Task?",
  "description": "Measure how AI changes work from request to completion, then use the results to guide workflow, staffing and delivery targets.",
  "category": "AI and Workplace Change",
  "type": "Knowledge / Advice",
  "date": "2026-11-23",
  "readTime": "3 min read",
  "heroImage": {
    "src": "/everyday-work-audit.webp",
    "alt": "A colleague reviews a workflow diagram beside a laptop",
    "width": 1594,
    "height": 986
  },
  "intro": "AI can speed up one step while the finished work still takes just as long. Some people may get time back while others have more to check or more exceptions to resolve. Before changing how the team works, who does the work or what you expect it to deliver, look at what happens from request to completion.",
  "profiles": [
    "administrative-operators"
  ],
  "sections": [
    {
      "heading": "AI changes some parts of the job more than others",
      "paragraphs": [
        "In an analysis published on 16 November 2026, Gallup reported how US employees said their time had changed across 12 work activities since they began using AI. Among people using AI at work at least a few times a week, 52% reported spending less time gathering information and 47% less time writing or drafting. Most reported spending about the same time working with customers or clients (82%) and collaborating with colleagues (78%).",
        [
          "Reviewing and correcting work went both ways. Some frequent users reported spending more time on it (21%), while a similar share reported spending less (23%). If your team is seeing a similar mix of changes, ask people at each stage what they’re doing differently. A writer who can draft faster and a colleague who has more to check may both be giving you an accurate account of the same workflow. ",
          {
            "text": "Read the Gallup analysis",
            "href": "https://www.gallup.com/workplace/716585/ai-changing-employees-spend-time-work.aspx"
          },
          "."
        ],
        [
          "Imagine a retailer using AI to draft catalogue entries from supplier records. Routine drafts reach review faster, but entries with conflicting dimensions still need checking. A catalogue editor doing ",
          {
            "text": "Administrative Operator",
            "href": "/profiles/administrative-operators/"
          },
          " work asks purchasing to confirm which model is in stock. Once purchasing updates the record, the editor can verify the entry against the right specification. The drafting time has fallen, while some entries can still wait for a decision before they go live."
        ]
      ]
    },
    {
      "heading": "Measure the work from request to completion",
      "paragraphs": [
        "Choose a recurring workflow. Agree where it starts, what counts as finished and what quality standard the result needs to meet. Compare periods with similar volumes and a similar mix of routine and difficult work. If the work mix has changed, compare like cases across the two periods.",
        "Use records you already have to see how long work takes, where it waits and how much gets completed on time. For a small sample, ask the people doing the work to estimate or log their active time by stage. Include time spent preparing inputs for AI, checking its output and fixing mistakes. Record who does each step so you can see whether effort has shifted between roles. Check quality using a measure that fits the work, such as corrections after delivery, reopened cases or a sample checked against the agreed standard."
      ]
    },
    {
      "heading": "Use the results to decide what to change",
      "bullets": [
        "Workflow. Start with the step where delays or rework are now concentrated. Look at a few cases to see what caused them. If the AI is working from incomplete information, improve what it receives. If work is waiting for a decision, clarify who can make it and what they need. Check whether that stage improves and whether the whole job finishes sooner.",
        [
          "Staffing. Look at whose workload fell and whose increased, including during busy periods. If work has shifted to a role already at capacity, consider protecting time for that work or training someone else to share it. Check workload in both roles before treating freed hours as capacity the team can use elsewhere. ",
          {
            "text": "What to consider before giving up staffing capacity",
            "href": "/blog/ai-savings-staffing-and-team-capability/"
          },
          "."
        ],
        [
          "Expectations. Base targets on what the team repeatedly delivers at the agreed quality and a sustainable pace. If one step is faster and completed work is still arriving at the same rate, keep the delivery target grounded in that rate. Revisit it when the team can show a sustained improvement in finished work. ",
          {
            "text": "Set realistic expectations for AI productivity",
            "href": "/blog/realistic-expectations-ai-productivity/"
          },
          "."
        ]
      ]
    },
    {
      "paragraphs": [
        "Choose one change the evidence supports. Agree with the people doing the work what you expect to improve and what you’ll check after the next few comparable cycles."
      ]
    },
    {
      "heading": "Use what you find to decide what to change",
      "bullets": [
        [
          {
            "text": "Find the review bottleneck",
            "href": "/blog/when-ai-produces-more-can-your-team-finish-more/"
          },
          " if more drafts are waiting for a check or approval."
        ],
        [
          {
            "text": "Check what capacity the team needs to keep",
            "href": "/blog/ai-savings-staffing-and-team-capability/"
          },
          " before booking the saving against staffing."
        ],
        [
          {
            "text": "Decide what to do with time the team has saved",
            "href": "/blog/where-does-ai-saved-time-go/"
          },
          " once the work is getting through faster."
        ]
      ]
    }
  ],
  "related": [
    "realistic-expectations-ai-productivity",
    "ai-savings-staffing-and-team-capability"
  ],
  "sources": [
    {
      "title": "Gallup, How AI Is Changing the Way Employees Spend Time at Work",
      "url": "https://www.gallup.com/workplace/716585/ai-changing-employees-spend-time-work.aspx",
      "date": "16 November 2026"
    }
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Added next steps for review queues, staffing and deciding how to use any time saved."
},
{
  "slug": "when-workplace-ai-starts-getting-things-wrong",
  "title": "Would Your Team Notice If Its AI Started Getting Things Wrong?",
  "description": "See how a team can spot recurring errors across AI-drafted replies, fix the workflow and check whether the change holds in everyday work.",
  "category": "AI Policy, Risk and Workplace Culture",
  "type": "Knowledge / Advice",
  "date": "2026-11-20",
  "readTime": "3 min read",
  "heroImage": {
    "src": "/everyday-work-audit.webp",
    "alt": "A colleague reviews a workflow diagram at a desk beside a laptop",
    "width": 1594,
    "height": 986
  },
  "intro": "Imagine two colleagues checking AI-drafted replies to cancellation requests. Each catches a wrong deadline, corrects the reply and moves on. Both customers get the right answer. Unless the colleagues compare what they saw, the next person in the queue may have to catch the same mistake again.",
  "profiles": [
    "relationship-workers"
  ],
  "sections": [
    {
      "paragraphs": [
        "When a team introduces human review, give someone responsibility for looking across the cases. A reviewer can put one reply right. Someone with a wider view can find out where else the error has appeared, get the AI workflow corrected and check whether the fix works."
      ]
    },
    {
      "heading": "How easily can people spot a decline?",
      "paragraphs": [
        [
          "In a study published on 13 November 2026, Nadine Schlicker and colleagues asked 48 participants, including doctors and final-year medical students, to classify recorded heart sounds. The researchers made the simulated AI recommendations less reliable over successive rounds. Participants corrected some of the bad recommendations, but their final decisions became less accurate as the advice worsened. When asked afterwards about changes in the system, 18 of the 48 reported noticing that its recommendations had become less reliable. ",
          {
            "text": "Read the study",
            "href": "https://www.nature.com/articles/s41746-026-03410-x?error=cookies_not_supported"
          },
          "."
        ],
        [
          "That was a controlled task using recordings. In a workplace where several people review the output, each person may see only a few of the cases affected. If you judge oversight by whether each case gets a sign-off, you can miss whether the team is picking up changes across cases. In its November guidance, the American Psychological Association asks whether the people overseeing AI have independent information and the authority to act when they find a problem. ",
          {
            "text": "Read the APA guidance",
            "href": "https://www.apa.org/pubs/reports/ai-workforce-full-report.pdf"
          },
          "."
        ]
      ]
    },
    {
      "heading": "Use the corrections to improve the AI",
      "paragraphs": [
        [
          "Back in the support team, the AI drafts replies using cancellation terms that still apply to earlier bookings. Both corrections involve customers who booked after the terms changed. For ",
          {
            "text": "Relationship Workers",
            "href": "/profiles/relationship-workers/"
          },
          " handling those requests, the booking date determines which terms to check and what they can offer the customer."
        ],
        "The reviewers flag both cases in the same place and include the booking date and the deadline the draft used. The team lead samples other replies and finds the same mistake. The AI has access to both versions of the terms, but the drafting workflow gives it no rule for choosing between them. The lead confirms the changeover date with the policy owner and has the workflow updated so it uses the booking date to select the right version.",
        "The team tests fresh drafts using bookings from both sides of the change. Staff keep reviewing AI-drafted replies as usual and flag any further deadline corrections. Over the next week, the lead samples new replies to see whether the mistake is still occurring and follows up on any earlier replies that gave customers the wrong deadline."
      ]
    },
    {
      "heading": "See if your team can catch the pattern",
      "paragraphs": [
        "Pick one AI-assisted task where a repeated mistake would matter. If you already have a run of similar corrections, trace what happened to them. Otherwise, try a few dummy cases with plausible drafts, some correct and some repeating the same mistake. Give them to different reviewers and let them use the records and reporting route they would have on a normal day.",
        [
          "If you need to agree how to raise a concern, start with ",
          {
            "text": "Staff Should Be Able to Challenge AI Decisions at Work",
            "href": "/blog/staff-challenge-ai-decisions-work/"
          },
          ". See whether the corrections reach someone who can connect them and get the workflow changed. If the reports never come together, agree where reviewers should flag the issue and who will look across cases. After a fix, try fresh cases that could expose the same mistake and keep checking the drafts staff see in daily work. If the error turns up again, use that case to find what the fix missed."
        ]
      ]
    },
    {
      "callout": true,
      "heading": "Agree who does what when AI gets it wrong",
      "bullets": [
        "Name who can pause the affected workflow and how the work will continue.",
        "Choose who reviews corrections across cases for a recurring error.",
        "Agree who can change the workflow and how they’ll test the fix."
      ],
      "paragraphs": [
        [
          {
            "text": "Decide who can pause the workflow while the team investigates",
            "href": "/blog/when-ai-goes-wrong-who-can-pause-it/"
          },
          "."
        ]
      ]
    }
  ],
  "related": [
    "staff-challenge-ai-decisions-work",
    "ai-policy-staff-can-apply",
    "how-employers-should-talk-about-ai"
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Added a short checklist and linked to its companion guide."
},
{
  "slug": "ai-savings-staffing-and-team-capability",
  "title": "AI Is Saving Time. Can Your Team Afford to Give It All Up?",
  "description": "Before turning AI time savings into a staffing reduction, check whether your team can handle busy periods and prepare more people to take on harder work.",
  "category": "Human Value, Skills and Leadership",
  "type": "Opinion",
  "date": "2026-11-19",
  "readTime": "3 min read",
  "intro": "When AI saves a team time, leaving a vacancy unfilled can look like a straightforward saving. I’d make that decision only after seeing how the team handles a busy period and how it will prepare more people to take on the harder work. Both are easier to address while there are still hours in the staffing plan to do something about them.",
  "profiles": [],
  "sections": [
    {
      "paragraphs": [
        [
          "Before counting a saving against staffing, ",
          {
            "text": "trace one workflow from request to completion",
            "href": "/blog/where-work-goes-when-ai-speeds-up-a-task/"
          },
          "."
        ]
      ]
    },
    {
      "paragraphs": [
        [
          "BSI’s November report, ",
          {
            "text": "Human by Design: Thriving in the AI Workforce",
            "href": "https://www.bsigroup.com/siteassets/pdf/en/insights-and-media/insights/white-papers/gl-grp-cross-thght-nss-hsw-mpd-mp-humanbydesignthrivingintheaiworkforce-0026.pdf"
          },
          ", asks how organisations can benefit from AI while sustaining the workforce they’ll depend on later. Drawing in part on a poll of 1,287 business leaders across nine markets, BSI recommends designing AI-enabled work so people can still learn, exercise judgement and progress. That belongs in the staffing decision as soon as the savings are on the table."
        ]
      ]
    },
    {
      "heading": "Look at when the team needs the time",
      "paragraphs": [
        "A recurring saving is a good reason to revisit staffing. Start by looking at what AI frees up in a normal week. Then check what happens when deadlines bunch up or someone with specialist knowledge is away. The hours saved on routine work may be spread across the team, while the difficult decisions still land with the same few people. A monthly total tells you how much time came back. The pattern of work tells you where you can safely give it up.",
        "Some spare time can help the team get through a busy week. It can also help the team become less dependent on the people who already know what to do. When AI takes over routine work, look at which parts gave people early practice making decisions they’ll need later.",
        [
          "If that route is shrinking, use some of the time saved to let newer colleagues take responsibility for a piece of harder work with an experienced colleague available. Give both people time for it during the working week. The test is whether the newer colleague can handle a similar job later with the usual level of support. A ",
          {
            "text": "short practice case",
            "href": "/blog/skills-to-keep-practising-with-ai/"
          },
          " can help someone get ready for that first assignment."
        ],
        "Imagine a software company where AI speeds up routine customer onboarding. Leaving a vacancy unfilled looks feasible until several complex migrations are due at once and two specialists have to work late. The team lead uses some of the saved time to let a newer colleague run a migration with a specialist available. At the next peak, the lead checks whether that colleague can run another migration with normal support and whether the team can meet its deadlines without the same overtime."
      ]
    },
    {
      "heading": "Decide how much of the saving to keep",
      "paragraphs": [
        "For one proposed staffing saving, agree what service needs to hold up, what workload the team can sustain and which piece of work another colleague should be ready to lead. Use evidence from a comparable busy period if you have it. If you still need to test the staffing plan, agree a review date and keep backup available. Record when the team needs to call on it.",
        "If service holds up at a sustainable pace and people are taking on more responsibility, there’s a case for releasing some of the saving. If the same few people keep working late or development time disappears at every peak, I’d keep enough of the gain to address that pressure. Agree what needs to improve and when you’ll look at the staffing decision again."
      ]
    }
  ],
  "related": [
    "where-does-ai-saved-time-go",
    "skills-to-keep-practising-with-ai"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues in discussion beside a whiteboard",
    "width": 1594,
    "height": 986
  },
  "updatedDate": "2026-12-04",
  "updateNote": "Linked to the guide for measuring work from request to completion."
},
{
  "slug": "ai-writing-pilot-helpfulness-quality",
  "title": "When the AI Your Team Likes Less Produces Better Work",
  "description": "An AI writing experiment found that planning questions improved briefs while taking longer. Test whether that extra step earns its time on complex work.",
  "category": "AI Job News and Current Affairs",
  "type": "News reflection",
  "date": "2026-11-18",
  "readTime": "3 min read",
  "intro": "If an AI writing tool gives you a draft in seconds, it feels helpful. A version that asks you to think through the assignment first can feel like extra work. For a paper that has to stand up to questions in a meeting, I’d want to know what those extra minutes buy.",
  "profiles": [
    "analysts"
  ],
  "sections": [
    {
      "heading": "The better briefs took longer",
      "paragraphs": [
        [
          "In a preprint posted on 22 October 2026, Viktor Kewenig and colleagues reported a randomised online experiment. The analysis covered 297 US participants who each wrote two simulated work briefs using the same AI model. For the first brief, one group used an interface that asked them to clarify their goal and plan the work before it generated a draft. The other group used a standard chat interface with an editable document. ",
          {
            "text": "Read the study",
            "href": "https://arxiv.org/html/2610.30945v1"
          },
          "."
        ],
        "The group that answered the planning questions spent about 28 minutes on the first brief, compared with 16 minutes for the other group. They rated the AI as less helpful and reported more mental effort. Their finished briefs scored modestly higher. The researchers used an AI judge to score the briefs, and human reviewers who rated a subset found an advantage in the same direction.",
        "That result makes me wary of choosing an AI writing workflow from a quick demo or a satisfaction survey alone. Those are useful ways to learn how the experience feels. For a complex paper, I’d also want to see whether the questions change what the writer investigates and what the reader is being asked to decide."
      ]
    },
    {
      "heading": "What would change in a board paper?",
      "paragraphs": [
        "Imagine an operations lead preparing a board paper on whether to close one of two distribution sites. The lead gives the AI cost forecasts, lease dates, warehouse capacity figures and customer delivery commitments. A request for a closure recommendation could turn those documents into a plausible paper based on the projected savings and average volumes.",
        "Before drafting, the AI could ask which decision the board needs to make at this meeting and which delivery commitments must be met through the transition. It could also ask what evidence supports the assumption that one site can absorb the work.",
        "The lead confirms that notice on the lease is due before the winter peak. After checking with the warehouse team, they establish that the remaining site can handle average volumes. Its ability to handle peak demand still needs testing. That gap changes the options worth putting to the board. Alongside keeping both sites and committing to closure now, the lead asks the AI to outline a third option. It would seek a short lease extension to test peak capacity before committing. The paper then needs to set out what the extension would cost, what the test would have to show and when the board would need to decide.",
        [
          "For ",
          {
            "text": "Analysts",
            "href": "/profiles/analysts/"
          },
          " preparing recommendations, that early exchange is a chance to identify an assumption worth checking while there’s still time to do something about it."
        ]
      ]
    },
    {
      "heading": "Check whether the questions earn their time",
      "paragraphs": [
        "If a brief regularly comes back with a request to rethink the recommendation, try asking the AI to raise the questions that could change it before writing. Start with one representative assignment. Use the same model and starting material for a direct draft and for a version that pauses for clarification. Count the time spent answering the questions, checking the source material and revising the paper through review. Ask the writers how helpful each approach felt.",
        [
          "Have a colleague read the finished versions without knowing how they were produced. Can they identify the decision, see what each option depends on and tell what still needs checking? If the questions surface something that changes a worthwhile decision or avoids substantial rework, keep them for that kind of assignment. A pilot can also show where the extra exchange adds time with little benefit. If you’re judging the wider effect on your team’s workload, see ",
          {
            "text": "Set Realistic Expectations for AI Productivity",
            "href": "/blog/realistic-expectations-ai-productivity/"
          },
          "."
        ]
      ]
    }
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues reviewing a paper together at a meeting table",
    "width": 1594,
    "height": 986
  },
  "related": [
    "realistic-expectations-ai-productivity",
    "use-ai-to-challenge-your-thinking-at-work",
    "which-human-skills-become-more-valuable"
  ]
},

{
  "slug": "finding-work-after-ai-exposed-job",
  "title": "When AI Changes the Work You Used to Do, Where Do You Look Next?",
  "description": "Looking for work after job loss? Find roles where you can combine an AI-exposed skill with another capability and show what you can deliver.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Coaching",
  "date": "2026-11-17",
  "readTime": "3 min read",
  "intro": "If you’ve lost a job in which AI now does part of the work, look for vacancies that still need the skill you were hired for as part of a wider role. A company that once hired someone to write product emails might now draft them with AI. It may still need someone who understands why customers stop using the product and can improve what happens next.",
  "profiles": [
    "output-creators"
  ],
  "heroImage": {
    "src": "/job-risk-reflection.webp",
    "alt": "A woman holding a notebook at a fork in a path",
    "width": 1594,
    "height": 987
  },
  "sections": [
    {
      "heading": "Finding another job can be the harder part",
      "paragraphs": [
        [
          "In a ",
          {
            "text": "9 November study",
            "href": "https://www.clevelandfed.org/publications/economic-commentary/2026/ec-202626-job-finding-and-unemployment-in-the-age-of-ai"
          },
          ", Cleveland Fed researchers Alexander Cline and Barış Kaymak looked at what happened to US workers aged 23 to 54 after generative AI became widely available. Among people already unemployed, the chance of finding work the following month fell more for those whose previous occupations were highly exposed to AI. Rates of leaving employment showed no consistent rise with AI exposure."
        ],
        "Slower re-employment was the main reason unemployment rose more in the highly exposed groups. The authors suggest that some employers may be holding back on hiring while they see how much work AI can take on. If employers need fewer people to do your old work, look at the wider responsibilities they’re hiring for. Which could you take on by combining your experience with another skill or using AI to produce a better result?"
      ]
    },
    {
      "heading": "From writing welcome emails to improving onboarding",
      "paragraphs": [
        "Imagine a software copywriter who loses her job after her agency loses a client. She sees a customer education vacancy that combines writing with investigating why new users get stuck. A project from her agency days gives her a reason to apply.",
        "She was asked to rewrite the welcome emails for a stock management app. On support calls, she heard why customers were stalling. They wanted to see what the app did with duplicate items before trusting it with their real stock lists. She and the product team agreed to offer a practice import with sample data.",
        [
          "As an ",
          {
            "text": "Output Creator",
            "href": "/profiles/output-creators/"
          },
          ", she used AI to draft separate guidance for managers approving the import and staff doing it, within the time set aside for one set of emails. She checked both versions with support. In the trial, a greater share of customers completed a live import without calling support than among those who received the usual emails."
        ],
        [
          "Her ",
          {
            "text": "AI-Era SWOT",
            "href": "/framework/#personal-swot"
          },
          " now has a strength she can show an employer. She can combine writing with customer research to improve how people get started with a product."
        ]
      ]
    },
    {
      "heading": "Look for a combination employers are hiring for",
      "paragraphs": [
        "Read a few live adverts beyond your old title. When you see a familiar skill, look at what else the employer wants the person to do. If you find yourself drawn to customer education, for example, check whether the work involves interviewing users, designing training or measuring how people use the product. Those jobs can call for quite different experience.",
        "Where you already have the combination, lead with a project that shows how you used it. Explain what changed for the people who used your work. If AI helped, say what it let you do better or at a scale you could manage, and how you judged the result.",
        "If the same gap keeps showing up in roles you want, check what level of skill employers ask for. A copywriter who has watched customers struggle through setup might learn to run a short user interview. If the vacancy requires years of experience running customer training, look for an opening where your skills meet more of what the employer needs today. If an advert leaves that distinction open, ask about a recent project at the first hiring conversation.",
        "Use what you find to choose a vacancy you can make a credible case for now, or a specific skill to build because it would let you do work you can see employers are seeking."
      ]
    },
    {
      "paragraphs": [
        [
          "If you want to check how demand for the wider role may be changing, ",
          {
            "text": "look for signs in the work and the people who rely on it",
            "href": "/blog/will-ai-replace-my-job/"
          },
          ". Once you have a role in mind, ",
          {
            "text": "choose a small project to practise the additional skill",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          "."
        ]
      ]
    }
  ],
  "related": [
    "ai-hiring-slowdown-canada-evidence",
    "which-ai-skill-learn-next-role",
    "mckinsey-ai-jobs-career-transition-2026"
  ],
  "sources": [
    {
      "title": "Alexander Cline and Barış Kaymak, Job Finding and Unemployment in the Age of AI",
      "url": "https://www.clevelandfed.org/publications/economic-commentary/2026/ec-202626-job-finding-and-unemployment-in-the-age-of-ai",
      "date": "Federal Reserve Bank of Cleveland, 9 November 2026"
    }
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Made the starting point for jobseekers clearer and linked to practical next steps."
},

{
  "slug": "ai-support-for-harder-cases-at-work",
  "title": "When AI Takes the Easy Cases, How Can It Help With the Hard Ones?",
  "description": "When AI handles routine work, design support for the harder cases people will keep. See how to test both parts of the workflow before launch.",
  "category": "AI and Workplace Change",
  "type": "Knowledge / Advice",
  "date": "2026-11-16",
  "readTime": "3 min read",
  "intro": "When AI starts handling routine requests, the queue on your desk may get shorter. A greater share of the work that reaches you can involve missing information, conflicting records or decisions that need someone else's judgement. When a team designs an AI workflow, it should plan for the cases that will come off people's desks and the help they'll need with the ones that stay.",
  "profiles": [
    "administrative-operators"
  ],
  "sections": [
    {
      "heading": "What happens to the work people keep?",
      "paragraphs": [
        [
          "In a November 2026 study, researchers asked 423 quality-control operators at one multinational manufacturer to choose between hypothetical versions of their job. In one version, operators made the final call and received an alert when AI disagreed with their assessment. In another, AI cleared straightforward cases and operators assessed the harder ones without the alert. On average, they preferred the version with decision support. The scenarios combined changes in pace, case difficulty and the help available to operators. ",
          {
            "text": "IZA discussion paper",
            "href": "https://docs.iza.org/dp19076.pdf"
          }
        ],
        "In the second version, the alert disappeared at the same time as the work became harder. Those are two choices a team can make independently. You can automate routine cases and still use AI to help staff work through the exceptions. The help might also need to change. An alert that something looks wrong is useful when checking hundreds of items. For a messy case, it may be more useful to see which records disagree and who can settle the question."
      ]
    },
    {
      "heading": "What should arrive with an exception?",
      "paragraphs": [
        "Imagine an accounts payable team setting up AI to read supplier invoices and send those that match the order and delivery records through its usual payment controls. It knows the remaining queue will contain a higher share of disputes and exceptions. Before the rollout, the team takes a few recent cases and asks what information the clerk needed to resolve each one.",
        [
          "Take a supplier's invoice for installing equipment. The supplier bills for completion. The signed job sheet shows that the equipment was installed, but a message in the project mailbox says commissioning was postponed. The clerk needs to find out whether the work done so far qualifies for payment. Tracing the paperwork and finding who can confirm what was agreed is familiar work for ",
          {
            "text": "Administrative Operators",
            "href": "/profiles/administrative-operators/"
          },
          "."
        ],
        "The team designs the handoff so AI can show the payment clause, the signed job sheet and the relevant project messages together, with links back to the originals. The clerk sees that the supplier asked to bill in stages and that the project manager agreed to consider it. She takes the exchange to the project manager, who checks with purchasing and agrees with the supplier to invoice the installation separately. The clerk can process the revised invoice once it comes through the usual approvals."
      ]
    },
    {
      "heading": "Test both parts before launch",
      "paragraphs": [
        "When planning an AI rollout, take a few completed cases that would still need a person. Work through them with the colleagues who handled them. Agree what the tool should gather or flag when it passes a case over, and which decisions still need someone's approval.",
        "Include these cases in the same trial as the routine ones. Check whether staff can get to the relevant records faster and explain the decisions they reach. Try several exceptions in a row to see how much time the team will need when those cases make up more of the day."
      ]
    }
  ],
  "related": [
    "when-ai-makes-work-more-complex",
    "ai-changes-tasks-redefine-roles"
  ],
  "heroImage": {
    "src": "/everyday-work-audit.webp",
    "alt": "A person sketching a workflow beside a laptop",
    "width": 1594,
    "height": 986
  }
},

{
  "slug": "ai-policy-staff-can-apply",
  "title": "Can Your Staff Apply Your AI Policy to Their Work?",
  "description": "See how routine AI use can expose private information and how leaders and supervisors can give staff guidance they can apply to everyday work.",
  "category": "AI Policy, Risk and Workplace Culture",
  "type": "Opinion",
  "date": "2026-11-13",
  "readTime": "4 min read",
  "intro": "An employee who uses AI to simplify a public document may reach for the same tool when the next job involves private information. The task still feels like rewriting. The organisation needs to make it clear why the rules change and what the employee can do instead.",
  "profiles": [
    "administrative-operators"
  ],
  "sections": [
    {
      "paragraphs": [
        [
          "A public-sector study posted as a preprint on 11 November 2026 gives leaders reason to check how well their guidance is reaching staff. Among 568 survey respondents in six EU countries, 65% reported having used generative AI at work. Only 19% said their organisation had adopted AI. Across the full sample of 3,362 public-sector workers in ten countries, more than half felt there was too little guidance. The survey recruited volunteers online in March 2025. ",
          {
            "text": "Esnaashari et al., Is generative AI really changing public sector work?",
            "href": "https://arxiv.org/html/2611.16102v1"
          }
        ],
        [
          "I find that combination worrying. Employers may still be deciding how to introduce AI while staff are already making daily decisions about what information to put into it. The researchers recommend reaching people through their supervisors, through induction and training, and through the tools they use. I’d judge the guidance by whether staff can apply it to the next case on their desk. ",
          {
            "text": "Study discussion and recommendations",
            "href": "https://arxiv.org/html/2611.16102v1#S4"
          }
        ]
      ]
    },
    {
      "heading": "The privacy decision happens before you paste",
      "paragraphs": [
        "Imagine a council housing officer who uses a public chatbot to put published repairs guidance into plain English. Later she writes an update for a resident about a repair. Before sending it, she pastes her draft into the same chatbot and asks it to make the wording clearer. The draft includes the resident’s name, address and a note explaining why they need extra time to answer the door.",
        [
          "The chatbot might do a perfectly good job of rewriting the email. The privacy risk arises as soon as the officer submits the draft, because those details have already gone to an external service. For ",
          {
            "text": "Administrative Operators",
            "href": "/profiles/administrative-operators/"
          },
          " who handle correspondence and case records, the guidance needs to answer a question that comes up before they use the tool. Can this service handle the information in this particular document? The UK Government’s AI Playbook makes data input a specific concern when staff use publicly available AI services. ",
          {
            "text": "UK Government AI Playbook",
            "href": "https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html"
          }
        ]
      ]
    },
    {
      "heading": "Give leaders and supervisors a clear responsibility",
      "paragraphs": [
        "Leaders should name who owns the guidance and make sure that person can decide which tools and accounts staff may use, what information each can handle and what checks are required before someone acts on an output. They also need to give teams a workable way to complete tasks that fall outside those permissions.",
        "A supervisor can make that guidance concrete in the repairs team’s reply template. Suppose the council has approved AI for rewriting public information only. The template can name the approved tool for rewriting published information and show how to use it on a generic paragraph before adding case details in the council’s own system. If the policy leaves the status of a tool or a type of case unclear, the supervisor takes that question to the person who owns the guidance and brings the answer back to the team.",
        "A policy that tries to list every possible case will be hard to keep current. Give staff clear rules for the decisions they make often and a person who can resolve the unusual ones. The examples can change as the work changes."
      ]
    },
    {
      "heading": "Test it with the people doing the work",
      "paragraphs": [
        "Take one routine task and one realistic exception. Ask staff to use the guidance available to them to explain which tool they’d use and what they could put into it. A useful exception is a standard reply with a paragraph copied from a case record. If two people reach different answers, find out where the guidance led them and resolve the ambiguity. Try again with a similar case. The check has worked when staff can make the decision during an ordinary shift and know who can help when the next case is less clear."
      ]
    }
  ],
  "related": [
    "can-you-use-ai-tool-at-work",
    "how-employers-should-talk-about-ai"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues talking beside a whiteboard",
    "width": 1594,
    "height": 986
  }
},
{
  "slug": "skills-to-keep-practising-with-ai",
  "title": "Which Skills Should Your Team Keep Practising When AI Does the Work?",
  "description": "See how delegating routine work to AI can reduce chances to learn the job, and use a short practice case to decide which skills your team still needs.",
  "category": "Human Value, Skills and Leadership",
  "type": "Knowledge / Advice",
  "date": "2026-11-12",
  "readTime": "4 min read",
  "intro": "When AI saves time on routine work, the gain is easy to see. What’s harder to see is what people used to learn by doing that work. A new starter who rarely has to put a plan together may get fewer chances to learn which details to check. They’ll need that judgement to check a plausible AI recommendation or handle an exception.",
  "profiles": [
    "team-coordinators"
  ],
  "sections": [
    {
      "paragraphs": [
        "I worry that companies will count the hours they save and overlook how people are supposed to learn the job. If your team is still expected to check AI recommendations and step in when they fall short, give people a chance to practise the decisions that responsibility depends on."
      ]
    },
    {
      "heading": "Why good results can hide a loss of practice",
      "paragraphs": [
        [
          "A November preprint by Moritz Diener and colleagues models this trade-off. Accepting a good AI answer saves effort on the task in front of you. In the model, when accepting answers repeatedly displaces independent practice, beginners can struggle to build skills and experienced workers can get rusty. The work can still come out right because the AI is supplying the answer. ",
          {
            "text": "Today’s Work, Tomorrow’s Workforce",
            "href": "https://arxiv.org/html/2611.06346v2"
          }
        ],
        [
          "Judy Hanwen Shen and Alex Tamkin tested one part of that idea with 52 Python users learning an unfamiliar library. Those given access to an AI assistant during two coding tasks scored lower on a quiz they took immediately afterwards without AI. The gap was largest on debugging questions. The study measured how much people learnt about one library in a short session. It gives managers a reason to look at what people are learning as well as what they’re getting done. ",
          {
            "text": "How AI Impacts Skill Formation",
            "href": "https://arxiv.org/html/2601.20245v2#S5.SS2"
          }
        ]
      ]
    },
    {
      "heading": "Which decision would you still need someone to make?",
      "paragraphs": [
        "Imagine an equipment-hire company that now uses AI to plan its delivery routes. Preparing a schedule used to give new coordinators regular practice spotting which delivery times were flexible and which depended on other work at the site. With the schedule already drawn up, they have fewer reasons to make those calls themselves.",
        "Then a van breaks down. The scheduling tool proposes moving a morning delivery to the afternoon. The booking record shows the site is open all day, so the change looks workable.",
        "In a practice case, the manager holds back the suggested schedule and asks a coordinator what they would do. The coordinator calls the site and learns that the customer has booked an installation crew for the morning. Then they check with a second site, which agrees to take its delivery later. With dispatch, the coordinator confirms that the remaining van can reach the first site before installation starts and still make the second delivery within its revised window.",
        [
          "That’s the kind of trade-off ",
          {
            "text": "Team Coordinators",
            "href": "/profiles/team-coordinators/"
          },
          " often handle. The tool could use the installation time once it had that information. The skill worth practising here is knowing which commitments to check, getting agreement to move one of them and confirming the revised plan is deliverable."
        ]
      ]
    },
    {
      "heading": "Use a short case to decide what to practise",
      "paragraphs": [
        "Pick a decision where a plausible AI recommendation could have a costly consequence and your team would still be expected to act. If you already see people handle it well on their own, use what you’ve observed. If you’re unsure, ask someone who knows the work to help turn a past case into a short exercise. Keep the usual records available and let people consult the colleagues they would normally call. Show the AI recommendation after they’ve made their own call, then compare what each plan took into account.",
        "Ask the team to explain which facts determined their choice and how they checked that the plan would work. If they found the key facts and agreed a workable plan, move on to a decision where you have less confidence. If they missed something, find out why. In the delivery case, an installation booking buried in a private inbox calls for a better shared record. If the information was available and the team overlooked its significance, give them time during the working week to practise weighing commitments with a more experienced colleague.",
        "Use a fresh case after the feedback. Look for whether the team can now recognise the commitment that changes the decision and explain what they would do about it. That gives you something concrete to look for when a similar case comes up at work."
      ]
    }
  ],
  "related": [
    "ai-answer-learning-work",
    "ai-changes-tasks-redefine-roles"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues discussing a document around a table",
    "width": 1594,
    "height": 986
  }
},

{
  "slug": "ai-freelance-services-personal-swot",
  "title": "When Clients Use AI, What Will They Still Hire You For?",
  "description": "Use a personal SWOT to identify a service clients will pay for when AI makes basic freelance work easier to do in-house.",
  "category": "AI Job News and Current Affairs",
  "type": "News reflection",
  "date": "2026-11-11",
  "readTime": "4 min read",
  "intro": "If clients hire you for work they may soon do with AI, look for a service you can offer while they still buy the original one. Start with a problem they already need solved and an area where you have expertise they lack. You can test whether they value that extra help on a job you’re already doing together.",
  "profiles": [
    "output-creators"
  ],
  "sections": [
    {
      "paragraphs": [
        [
          "The OpenAI and Upwork study published on 10 November offers a reason to start now. Content writing lost share on Upwork between early 2023 and late 2025. Writing was a common use in the sampled ChatGPT conversations, which suggests one way some clients may be taking on work themselves. Upwork’s AI-related briefs also combined skills in ways that had been less common. Some clients wanted someone to build a chatbot and connect it to the software their business already used. The second part of that job is what gets the chatbot into day-to-day use. ",
          {
            "text": "OpenAI and Upwork’s study",
            "href": "https://cdn.openai.com/pdf/openai-upwork-full-report.pdf"
          }
        ]
      ]
    },
    {
      "heading": "Find the part of the job that needs your expertise",
      "paragraphs": [
        "Imagine a freelance packaging designer who makes label artwork and product mock-ups for a small coffee roaster. The roaster still commissions that work. It wants to try three new blends in local shops, but has limited cash to spend on bags before it knows which blends will sell. The fully printed bags it priced would commit it to more stock than it wants for the trial.",
        "The designer has taken other small brands through short print runs. She knows how to make the three blends look like a range while helping shoppers tell them apart. She proposes one stock bag and designs a set of labels with a shared layout and a distinct colour for each blend. She checks supplier quotes, makes prototypes on filled bags and runs a small packing test with the team. The test tells them how long labelling will add to each batch, which goes into the cost of the trial. That gives the roaster a way to trial the range and a cost it can compare with a fully printed run once it knows what sells.",
        [
          "The roaster could use AI to sketch how the range might look on a shelf. To decide what to order, it needs someone who can turn a design into a pack the team can produce at a cost the trial can bear. That takes the designer’s experience with printers, materials and small production runs. The designer can charge for developing and proving that solution. For ",
          {
            "text": "Output Creators",
            "href": "/profiles/output-creators/"
          },
          " like her, the expertise behind the finished work can become part of what clients buy."
        ]
      ]
    },
    {
      "heading": "Use a personal SWOT to decide what to offer",
      "paragraphs": [
        [
          "A ",
          {
            "text": "personal SWOT",
            "href": "/framework/#personal-swot"
          },
          " helps you connect an exposed part of your work with a service you’re equipped to provide. The designer could start with four observations from work she already does."
        ]
      ],
      "bullets": [
        "Strength. She has delivered packaging for small launches and knows how to balance shelf appeal, print costs and what a packing team can handle.",
        "Weakness. Most of her fees come from artwork and mock-ups. Clients rarely see the production decisions she could help them make.",
        "Opportunity. The roaster needs an affordable way to test a new range. AI could speed up the first visual options, giving her more time to work out which designs it can afford to produce.",
        "Threat. Clients could start making their own mock-ups and commission fewer of them."
      ]
    },
    {
      "paragraphs": [
        [
          "That points to a service she can test on the roaster’s next launch. Choose one current client who faces a problem your strengths could help solve. Offer a paid piece of work with a result you can check. For the designer, that means a packaging option the roaster can afford, apply and use for the trial. Upwork found larger posted budgets for AI-related fixed-price projects and more time logged on hired hourly contracts, with similar posted hourly rates after accounting for the type and timing of the work. The designer needs to price the time it takes to get samples and run the packing test. ",
          {
            "text": "OpenAI and Upwork’s budget and hours analysis",
            "href": "https://cdn.openai.com/pdf/openai-upwork-full-report.pdf#page=9"
          }
        ],
        "If the client pays for that extra help and uses the result, you have a reason to offer it again. You’ve also found a strength worth making visible while clients still know you for the basic service."
      ]
    }
  ],
  "related": [
    "which-ai-skill-learn-next-role",
    "ai-professional-advice-client-value"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three people discussing a document around a table",
    "width": 1594,
    "height": 986
  }
},

{
  "slug": "ai-job-less-enjoyable-change-careers",
  "title": "AI Has Made Your Job Less Enjoyable. Should You Change Careers?",
  "description": "When AI changes the work you enjoyed, consider whether to adapt to the evolving role or use your SWOT to explore a different career.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Coaching",
  "date": "2026-11-10",
  "readTime": "5 min read",
  "intro": "You may be getting more done with AI while enjoying your work less. Perhaps the tasks that drew you into your profession are becoming a smaller part of the day. Learning the tools helps you keep up, but leaves a harder question: do you still want the role you are adapting to?",
  "sections": [
    {
      "paragraphs": [
        "If AI is changing the nature of that role across the profession, another employer may offer much the same work. It is worth exploring what you could value in the evolving role, alongside whether you want to develop a different career."
      ]
    },
    {
      "heading": "What has lost its appeal?",
      "paragraphs": [
        [
          "Adaptavist’s ",
          {
            "text": "New developer realities report",
            "href": "https://static.adaptavistassets.com/downloads/adaptavist_new_developer_realities_report.pdf"
          },
          ", featured in its ",
          {
            "text": "5 November article",
            "href": "https://www.adaptavist.com/blog/what-ai-means-for-the-future-of-software-engineering"
          },
          ", captures this tension. In a March 2026 survey of 1,000 developers across the UK, US, Netherlands, Spain and Germany, 83% said AI had made them more productive. Yet 46% believed AI was making software development a less attractive career."
        ],
        "Those experiences invite a personal question about what makes the work worthwhile. Looking at recent work can help you recognise what has lost its appeal. You might miss making something yourself, investigating a difficult problem or seeing your expertise grow through practice. What has taken its place, and how do you feel about that work?"
      ]
    },
    {
      "heading": "Could you find value in the changing role?",
      "paragraphs": [
        "As a hypothetical example, imagine a software developer who enjoyed turning an idea into working code. Her team now uses AI agents for much of the implementation. She spends more time setting direction, reviewing changes and deciding whether the resulting system meets users’ needs. Her manager increasingly expects her to oversee a wider body of work and take responsibility for its quality, even when she has written less of the code herself.",
        [
          "She is already experiencing the shift in both tasks and expectations. For this ",
          {
            "text": "Digital Builder",
            "href": "/profiles/digital-builders/"
          },
          ", the question is whether she wants to grow into that version of the role. Her technical understanding helps her assess design choices and recognise where generated changes could create problems elsewhere in the system. She may find satisfaction in that wider responsibility and want to develop it further."
        ],
        "She may also find that the work she most enjoyed has become too small a part of the role. Looking at the responsibilities now expected of her gives her a basis for deciding whether to adapt or explore another career. Moving to another employer could leave her facing the same choice.",
        "Your own experience may reveal a similar choice. Consider where the role’s value is moving and whether that contribution interests you. A useful development goal needs both a reason for someone to value it and a reason for you to pursue it."
      ]
    },
    {
      "heading": "Use your SWOT to explore another direction",
      "paragraphs": [
        [
          "If the evolving role feels unattractive, a personal ",
          {
            "text": "AI-Era SWOT",
            "href": "/framework/#personal-swot"
          },
          " can help you examine a different career. Begin with the work you already do and the capabilities you could carry forward. Then consider a possible direction in enough detail to test it."
        ],
        "For the developer, the first notes might look like this:"
      ],
      "bullets": [
        "Strengths: She understands how systems work and can explain technical constraints clearly to colleagues.",
        "Weaknesses: Most of her evidence of achievement concerns implementation. She has limited experience of leading discovery work with customers.",
        "Opportunities: A conversation with a service lead reveals a possible assignment investigating why users struggle with a digital service. That could let her test work focused more on understanding needs.",
        "Threats: Demand for her current implementation work may fall. AI may also change the research and analysis involved in the direction she is considering."
      ]
    },
    {
      "paragraphs": [
        "The opportunity is a lead to investigate. She still needs to establish what the day-to-day work involves, whether she enjoys it and what employers expect from someone entering it.",
        "Your SWOT may point somewhere quite different. Its value comes from connecting your experience with credible opportunities, while making gaps and assumptions visible. The time and income you would need while developing a new career also belong in that assessment."
      ]
    },
    {
      "heading": "Choose a next step you can learn from",
      "paragraphs": [
        "If adapting looks promising, your current work can guide your development. The responsibilities you are taking on may show where stronger capability or support would help you find more value in the role.",
        [
          "If another career looks more appealing, understanding its everyday work and entry requirements will help you assess the move before committing to substantial retraining. Conversations with people doing that work, or opportunities to experience it, can give you a clearer view. The guide to ",
          {
            "text": "assessing a route into a new role",
            "href": "/blog/mckinsey-ai-jobs-career-transition-2026/"
          },
          " takes that investigation further."
        ],
        "If you are still unsure, focus on the uncertainty that most affects your choice. You might need a clearer view of your role’s future responsibilities or the demands of an alternative career. Knowing what you need to find out gives the investigation a direction; deciding when to revisit it keeps the question open without leaving it indefinitely unresolved.",
        "Managers can help by discussing how expectations are changing and what support people need to meet them. Development conversations should leave room for how staff feel about the evolving work, alongside how well they perform it. Time for development needs to fit within a sustainable workload.",
        "The aim is to move towards work you have reason to value and a realistic prospect of doing. Your experience of the changing role, supported by your SWOT, can help you judge whether that means adapting within your profession or preparing for a different career."
      ]
    }
  ],
  "profiles": [
    "digital-builders"
  ],
  "related": [
    "ai-job-change-career-progression",
    "mckinsey-ai-jobs-career-transition-2026",
    "which-ai-skill-learn-next-role"
  ],
  "heroImage": {
    "src": "/job-risk-reflection.webp",
    "alt": "A professional holding a notebook and considering two paths",
    "width": 1594,
    "height": 987
  },
  "sources": [
    {
      "title": "Adaptavist, New developer realities: what AI means for the future of software engineering",
      "url": "https://www.adaptavist.com/blog/what-ai-means-for-the-future-of-software-engineering",
      "date": "5 November 2026, updated 9 November 2026"
    },
    {
      "title": "Adaptavist, New developer realities — full report",
      "url": "https://static.adaptavistassets.com/downloads/adaptavist_new_developer_realities_report.pdf",
      "date": "2026; survey conducted by Attest in March 2026"
    }
  ]
},

{
  "slug": "ai-changes-tasks-redefine-roles",
  "title": "AI Has Changed the Tasks. Have You Redefined the Roles?",
  "description": "Define roles and responsibilities as you establish an AI workflow, so people know what they own and work is neither duplicated nor missed.",
  "category": "AI and Workplace Change",
  "type": "Coaching",
  "date": "2026-11-09",
  "readTime": "5 min read",
  "intro": "AI can change a job before anyone updates its responsibilities. Someone starts producing work they previously asked a colleague to do. That colleague spends more time checking or editing, while both are still working to expectations set for the old arrangement. Has the organisation decided what their roles should now deliver?",
  "sections": [
    {
      "paragraphs": [
        [
          "HRCI’s report ",
          {
            "text": "Redesigning Work: How AI Is Changing Jobs and How HR Can Lead",
            "href": "https://www.hrci.org/docs/default-source/pdf-documents/redesigning-work.pdf?sfvrsn=ff7452ec_1"
          },
          ", ",
          {
            "text": "announced on 6 November",
            "href": "https://www.hrci.org/about-hrci/press/press-releases/2026/11/06/ai-is-reshaping-jobs-hr-must-lead-the-redesign"
          },
          ", recommends starting with the outcomes a team needs, examining its tasks and involving employees in redesigning the work. Updated job descriptions follow those decisions. Role definition belongs in the design of the AI workflow, so people understand what they will be responsible for when it begins. Teams already using AI can use the same approach to resolve responsibilities that have drifted."
        ]
      ]
    },
    {
      "heading": "Two jobs can change at once",
      "paragraphs": [
        "As a hypothetical example, imagine an account manager who used to brief a writer on a client proposal. The account manager understood the client’s needs and commercial terms. The writer developed the argument and wrote the proposal.",
        "Now the account manager uses approved AI to produce a complete draft and sends it to the writer to tidy up. Over several months, this becomes the usual way of working.",
        [
          "The account manager has taken on proposal development alongside managing the client. The writer’s work has narrowed from developing proposals to editing them. For ",
          {
            "text": "Output Creators",
            "href": "/profiles/output-creators/"
          },
          ", that could mean a substantial change in what the business needs from their role."
        ],
        "Yet the account manager may still be assessed mainly on client relationships and sales, with little time allowed for developing proposals. The writer may still be expected to take responsibility for persuasive, accurate proposals while being asked only to polish finished drafts. Both need clarity about the job they are now doing."
      ]
    },
    {
      "heading": "What does the team need each role to deliver?",
      "paragraphs": [
        "When establishing an AI workflow, start with the result the work serves. In this example, the business needs proposals that address client needs and make commitments it can fulfil. Producing more drafts is only useful if it helps achieve that result.",
        "Before putting the workflow into use, work through how those proposals will be produced with the people involved. What will AI do, and what will each person be responsible for? Which existing duties will move or end? Consider the whole job, including deciding what to offer, developing the proposal and approving what reaches the client.",
        "Then consider the roles together. The manager might decide that account managers should own routine proposals, with training and clear authority over what they can promise. The writer could concentrate on complex proposals and maintaining editorial standards, if the volume and difficulty of that work justify a continuing role.",
        "Another team might need writers to retain responsibility for proposal development, using AI to help them produce it. The account manager’s AI draft would then be an input to that work. The choice depends on the outcomes and expertise the business needs. Agree it as part of establishing the workflow, so both people know the scope of their roles from the start.",
        "There may also be less demand for writing overall. If occasional editing is all that remains, management needs to acknowledge the reduced scope and discuss its implications with the affected staff. Giving the writer an impressive new description without worthwhile work behind it would leave that issue unresolved."
      ]
    },
    {
      "heading": "Make the revised responsibilities workable",
      "paragraphs": [
        "Once a direction is agreed, ask what each person would need to carry it out. Taking responsibility for a proposal requires enough time, relevant knowledge and authority to make or obtain the necessary decisions.",
        "For the account manager, what existing duties could be reduced if proposal development becomes a regular responsibility? For the writer, what would they be expected to decide, and how would their contribution be assessed? Agree any training and support before treating the new arrangement as established.",
        "The manager should work through these questions with both people and make the revised responsibilities explicit. For example, who owns the proposal’s argument, who confirms its commercial commitments, and who approves the final version? If both people expect to rewrite the argument, they may duplicate effort. If each assumes the other checks the commitments, that work may be missed.",
        "Those decisions should be reflected in the role descriptions and performance expectations. A revised role also needs to fit a sustainable working day.",
        [
          "If these changes affect your own development, ",
          {
            "text": "AI Has Changed Your Job. Has Your Career Path Kept Up?",
            "href": "/blog/ai-job-change-career-progression/"
          },
          " explores that separate conversation. First establish what the role is becoming, so development plans have a clear purpose."
        ]
      ]
    },
    {
      "heading": "Define the roles before the workflow becomes routine",
      "paragraphs": [
        "Take an AI workflow your team is preparing to introduce or expand. If you lead the team, bring the affected people into the role-design discussion. If you are taking part, ask how the proposed workflow will change your responsibilities and those of your colleagues.",
        "Agree:"
      ],
      "bullets": [
        "The outcome each role will be responsible for delivering.",
        "Which duties it will retain, gain or stop, including work moving to another role or to AI.",
        "Who can make the key decisions and who is accountable for the completed work.",
        "The time, training and support needed, and how the revised contribution will be assessed."
      ]
    },
    {
      "paragraphs": [
        "Walk through a typical assignment using that division of responsibilities. Can everyone explain what they will do and what they will rely on someone else to do? Look for duplicated duties and work without an owner. Resolve those points before the workflow goes into regular use.",
        "Where a responsibility is still uncertain, give it an interim owner for the pilot and agree what the trial needs to establish. Set a review date before the pilot begins. The team should know who will do the work while it learns what a lasting arrangement should look like.",
        "Use the first complete work cycle to check whether the agreed roles deliver the required outcomes within the capacity available. Adjust them where the trial reveals a problem. If AI is already in use, bring the current arrangement into the same discussion and agree the responsibilities from here."
      ]
    },
    {
      "heading": "Source",
      "bullets": [
        [
          "HRCI, ",
          {
            "text": "Redesigning Work: How AI Is Changing Jobs and How HR Can Lead",
            "href": "https://www.hrci.org/docs/default-source/pdf-documents/redesigning-work.pdf?sfvrsn=ff7452ec_1"
          },
          ", particularly pages 4–6. ",
          {
            "text": "Report announcement, 6 November 2026",
            "href": "https://www.hrci.org/about-hrci/press/press-releases/2026/11/06/ai-is-reshaping-jobs-hr-must-lead-the-redesign"
          },
          "."
        ]
      ]
    }
  ],
  "profiles": [
    "output-creators"
  ],
  "related": [
    "ai-expands-skills-changes-specialist-value",
    "ai-job-change-career-progression",
    "how-ai-is-changing-everyday-work"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues discussing their work beside a whiteboard",
    "width": 1594,
    "height": 986
  }
},

{
  "slug": "give-staff-room-to-experiment-with-ai",
  "title": "Give Staff Room to Try an AI Idea That Might Go Nowhere",
  "description": "Giving staff room to try their own ideas with AI can build motivation and uncover customer problems worth solving.",
  "category": "AI Policy, Risk and Workplace Culture",
  "type": "Opinion",
  "date": "2026-11-06",
  "readTime": "3 min read",
  "intro": "If the only reason you’re given to use AI is to get through your work faster, it’s fair to wonder what you get out of it. The report is due sooner. There’s another report waiting. I’d give people some room to try something they’re curious about, even if they’d struggle to explain its business value in advance.",
  "sections": [
    {
      "paragraphs": [
        [
          "In a ",
          {
            "text": "2 November interview with The Washington Post",
            "href": "https://www.washingtonpost.com/business/2026/11/02/why-mandating-ai-use-workplace-can-backfire/"
          },
          ", Stanford researcher Arvind Karunakaran makes the point that employees can use up plenty of AI tokens without doing anything useful. He suggests giving people scope to experiment and share what works. That gives staff something they can take back to their own work. A colleague’s rough demo can also make you think, “I wonder if I could use that for something I’ve been stuck on.”"
        ]
      ]
    },
    {
      "heading": "An idea you’d never put in a business case",
      "paragraphs": [
        [
          "In April 2025, Shopify made AI use a baseline expectation. What caught my attention was what the company encouraged people to do with it. In ",
          {
            "text": "Shopify’s account of its internal AI playground",
            "href": "https://www.shopify.com/news/unserious-exploration"
          },
          ", engineer Daniel Beauchamp describes how staff build small, sometimes deliberately silly prototypes and share them on an internal site called Quick. You can show someone an idea while you’re still figuring out what it might be good for."
        ],
        "Imagine working at an equipment hire branch. Customers often ask whether a machine will fit through their front door. One of the advisers uses AI to turn that question into a daft little quiz, using made-up examples. A colleague who handles returns has a go and says, “The front door’s usually fine. It’s the turn at the top of the stairs.”",
        "That’s a different problem from the one the adviser set out to solve. The two colleagues look back at why equipment came back unused and find cases where customers could get it through the door but couldn’t get it upstairs. They check which machines are awkward to manoeuvre and try asking about tight turns when customers book those models. The quiz may never leave the branch. It has already helped two people who see different ends of a hire work out where a better conversation could save a customer a wasted trip."
      ]
    },
    {
      "heading": "Give people a reason to come back to it",
      "paragraphs": [
        "The adviser has had a chance to turn her own idea into something a colleague could try. That’s a good reason to learn a bit more about AI. Next time she has an idea she would usually leave in her notebook, she knows how to get a first version in front of someone. If it goes nowhere, a colleague might still pick up a technique or see why an approach they were considering would be awkward in practice. Both are worth talking about.",
        "Exploration takes time, especially when the team is already stretched. If people feel they have to produce an impressive demo or catch up on their regular work afterwards, I’d rethink how they’re being asked to take part. A place to share rough ideas might help one team. Somewhere safe to try them might be what another team needs first.",
        "If someone on your team had an odd idea they wanted to try with AI, where would they try it, and who would they show?"
      ]
    }
  ],
  "profiles": [],
  "related": [
    "ai-training-more-than-tools",
    "how-employers-should-talk-about-ai"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues discussing an idea around a table",
    "width": 1594,
    "height": 986
  }
},

{
  "slug": "ai-training-more-than-tools",
  "title": "AI Training Must Cover More Than the Tools",
  "description": "AI training should cover effective tool use, security, privacy and responsible judgement. A practical exercise helps managers check whether staff are ready.",
  "category": "Human Value, Skills and Leadership",
  "type": "Knowledge / Advice",
  "date": "2026-11-05",
  "readTime": "4 min read",
  "intro": "Before asking people to use AI at work, managers should make sure they have the training to use it well. That includes getting a useful result, protecting information and knowing when an AI-generated answer needs to be challenged. A demonstration of faster drafting leaves too much for staff to work out on their own.",
  "profiles": [],
  "sections": [
    {
      "paragraphs": [
        [
          "This guide is about what to teach. For help making time to use it, see ",
          {
            "text": "how to set up a two-week practice loop",
            "href": "/blog/ai-training-time-practise-work/"
          },
          "."
        ]
      ]
    },
    {
      "heading": "A wider view of AI capability",
      "paragraphs": [
        [
          "In its ",
          {
            "text": "29 October guidance on AI in pension schemes",
            "href": "https://www.thepensionsregulator.gov.uk/en/document-library/scheme-management-detailed-guidance/governing-body-detailed-guidance/use-of-artificial-intelligence-ai-in-pension-schemes"
          },
          ", the UK Pensions Regulator connects understanding AI with the ability to identify risks and ask informed questions. Its example of AI handling member complaints includes what personal data the system accesses, where people remain involved and how employees are trained."
        ],
        "That is a useful starting point for thinking about training across the workplace. Someone may know how to get a polished answer from an AI tool while being unsure whether they should upload the source material or act on the result. Employers need to address those decisions as part of preparing people for the work.",
        [
          "The ",
          {
            "text": "Australian Cyber Security Centre’s small-business guidance",
            "href": "https://www.cyber.gov.au/sites/default/files/2025-12/artificial_intelligence_for_small_business.pdf"
          },
          " makes this practical. It recommends training staff on responsible use involving sensitive information, and on checking outputs for inaccuracies and bias. It also asks businesses to examine how their AI providers handle data. Those arrangements give staff a basis for applying what they learn."
        ]
      ]
    },
    {
      "heading": "What the training should cover",
      "paragraphs": [
        "For an everyday use such as drafting, research or summarising documents, I would expect training to cover four areas:"
      ],
      "bullets": [
        "Using the tool for the task. Staff should understand what it can help with, how to supply useful context and how to judge whether the result serves its purpose. Practise on work relevant to their role.",
        "Protecting information. Explain which tools and accounts are approved, what information may be entered and what must stay out. Cover confidential business material as well as personal data. Show how to recognise suspicious requests for information or access.",
        "Using the result responsibly. Teach people to check important facts against reliable sources, question unsupported claims and look for unfair assumptions. Make clear which decisions need human review and when AI use should be explained to others.",
        "Getting help when something goes wrong. Staff need to know whom to contact after an accidental upload, a misleading answer or unexpected tool behaviour. Give them a safe way to pause and ask before proceeding."
      ]
    },
    {
      "paragraphs": [
        "The balance will vary with the work. A team drafting internal updates needs different depth from one using AI to support decisions about customers or employees. Managers should establish the approved uses and data rules with appropriate support, then teach staff how to apply them."
      ]
    },
    {
      "heading": "Put those decisions into the exercise",
      "paragraphs": [
        "As a hypothetical example, imagine a small service business introducing AI-assisted customer replies. The manager demonstrates how to turn a long complaint into a concise, courteous response.",
        "For the training exercise, staff receive a fictional complaint containing contact details, payment information and a refund request. Before drafting, they must decide which information the approved tool is permitted to receive. The manager shows them a safe version of the input and explains where the full customer record should remain.",
        "The exercise also includes an AI draft promising a refund within five days. Staff check that promise against the company’s actual terms and approval process. They revise the reply and identify who must agree the refund. Finally, they work through what to do if they accidentally submit information that should have stayed out of the tool.",
        "This teaches the whole task: using AI to prepare a response while protecting the customer and avoiding an unsupported commitment. It also reveals gaps in the employer’s preparation. If the manager cannot explain what data is permitted or who handles an incident, those arrangements need attention before staff are expected to use the tool."
      ]
    },
    {
      "heading": "Check readiness before extending use",
      "paragraphs": [
        "Choose one AI use your team is introducing or already relies on. Compare its training with the four areas above, then ask staff to work through a realistic scenario using fictional information.",
        "Watch where they hesitate. Can they choose appropriate inputs, spot a misleading claim and explain when they need help? Use the answers to improve the training and clarify responsibilities. If a material question remains unresolved, keep that use limited until the team has an answer.",
        [
          "Give people ",
          {
            "text": "time to practise during work",
            "href": "/blog/ai-training-time-practise-work/"
          },
          ", including time for questions and feedback. Revisit the training when the tool, its access or the task changes."
        ]
      ]
    },
    {
      "paragraphs": [
        [
          "For your own learning, start by ",
          {
            "text": "choosing a skill for a result you want to produce",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          ". The ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " can help you connect that result to your wider work and goals."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "The Pensions Regulator: Use of artificial intelligence (AI) in pension schemes",
      "url": "https://www.thepensionsregulator.gov.uk/en/document-library/scheme-management-detailed-guidance/governing-body-detailed-guidance/use-of-artificial-intelligence-ai-in-pension-schemes",
      "date": "29 October 2026"
    },
    {
      "title": "Australian Signals Directorate’s Australian Cyber Security Centre: Artificial intelligence for small business — Managing cyber security risks",
      "url": "https://www.cyber.gov.au/sites/default/files/2025-12/artificial_intelligence_for_small_business.pdf",
      "date": "accessed 5 November 2026"
    }
  ],
  "related": [
    "ai-training-time-practise-work",
    "can-you-use-ai-tool-at-work"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues discussing a workplace topic beside a whiteboard",
    "width": 1594,
    "height": 986
  },
  "updatedDate": "2026-12-04",
  "updateNote": "Clarified the focus on what to teach and linked to a practice plan."
},

{
  "slug": "ai-hiring-slowdown-canada-evidence",
  "title": "Is AI Behind the Hiring Slowdown? New Evidence from Canada",
  "description": "Canada’s new hiring study challenges a blanket AI explanation. Use ADAPTOR to assess changing demand and choose a practical next move.",
  "category": "AI Job News and Current Affairs",
  "type": "News reflection",
  "date": "2026-11-04",
  "readTime": "4 min read",
  "intro": "If you are struggling to find work while hearing that AI is replacing jobs, it is easy to connect the two. A new Canadian study gives reason to question that explanation. Understanding what is making your next move difficult matters: fewer openings and changing work requirements call for different responses.",
  "profiles": [],
  "heroImage": {
    "src": "/job-risk-reflection.webp",
    "alt": "A professional holding a notebook and considering two paths",
    "width": 1594,
    "height": 987
  },
  "sections": [
    {
      "heading": "What the Canadian study found",
      "paragraphs": [
        [
          "On 28 October 2026, Statistics Canada published ",
          {
            "text": "research on hiring and job separations",
            "href": "https://www150.statcan.gc.ca/n1/pub/36-28-0001/2026010/article/00003-eng.htm"
          },
          ". It found no broad evidence so far that AI had led to substantial decreases in hiring or increases in job separations in Canada."
        ],
        "The researchers analysed employees aged 15–64 in Canada’s ten provinces from January 2006 to August 2026. They compared occupations by potential AI exposure and whether AI might complement or substitute for human work.",
        "Hiring among younger workers weakened across exposure groups, with declines generally beginning before ChatGPT became publicly available. Job separations, which include voluntary departures, generally remained within historical ranges. The authors also noted more volatile results in coding-intensive occupations.",
        "These are early Canadian findings based on potential exposure. The effect of AI in a particular workplace still depends on how employers use it and organise the work."
      ]
    },
    {
      "heading": "Separate the job market from the work",
      "paragraphs": [
        "My reading is that we should be careful about turning a difficult job search into a verdict on an occupation. A hiring slowdown deserves attention even while its causes remain uncertain. You still need to find paid opportunities, and you may need more options than you originally expected.",
        "Alongside that, examine how AI changes the work employers want. Are they asking for fewer routine outputs, different responsibilities or experience using AI? Those observations can shape a development goal. Choose any AI training around the work it would help you do.",
        [
          "The ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " connects these questions through Profile, Personal SWOT, Goals and Action. Start with the work you can contribute, then assess the changes around it."
        ]
      ]
    },
    {
      "heading": "Turn a worry into a personal assessment",
      "paragraphs": [
        "As a hypothetical example, imagine Nadia, an early-career office administrator looking for her next role. She sees few suitable vacancies and wonders whether AI has made her experience obsolete.",
        [
          "She maps the work behind her job title: maintaining records, following up requests and organising documents. This gives her an ",
          {
            "text": "Administrative Operator",
            "href": "/profiles/administrative-operators/"
          },
          " starting point for examining what employers still need."
        ],
        [
          "Nadia reviews recent vacancies in her intended market and speaks with a recruiter. Recruitment is limited, but some openings combine administration with improving AI-assisted processes. She uses that information to build a more specific ",
          {
            "text": "AI-Era SWOT",
            "href": "/framework/#personal-swot"
          },
          ":"
        ]
      ],
      "bullets": [
        "Strength: She has experience keeping request records accurate and following work through to completion.",
        "Weakness: She has little experience configuring or assessing an AI-assisted workflow.",
        "Opportunity: Some relevant vacancies ask for process-improvement capability alongside administrative experience.",
        "Threat: Suitable openings are scarce, while AI makes routine drafting easier to automate or handle independently."
      ]
    },
    {
      "paragraphs": [
        "Her concern now leads to two practical priorities: investigate a relevant capability gap and consider a wider range of paid opportunities. The reason for limited recruitment remains an open question."
      ]
    },
    {
      "heading": "Choose a goal that responds to the evidence",
      "paragraphs": [
        "Nadia sets a short-term goal: within a month, be able to demonstrate and explain an AI-assisted request-tracking workflow relevant to the vacancies she has found.",
        "Her first actions are to clarify the expected workflow with the recruiter and practise using fictional records. She will test whether requests reach the right person, whether missing information is flagged and whether the completed record is accurate. She asks someone familiar with the work to assess how closely her demonstration matches what an employer needs.",
        "That feedback will help her decide whether to develop the capability further or change direction. She continues applying for paid work during the month, including adjacent roles that use her existing experience."
      ]
    },
    {
      "heading": "Make your next move specific",
      "paragraphs": [
        "Choose one assumption about AI and your prospects. Over the next two weeks, examine recent vacancies or changed responsibilities and speak with someone close to that work. If you are employed, a manager can help clarify what has actually changed and which capabilities the team expects to need.",
        "Use the evidence to update your SWOT and choose a goal. If AI-related requirements recur, identify a capability you can develop or demonstrate. If opportunities are scarce across the options you are considering, broaden the search alongside any learning. If the picture is unclear, name the missing information and set a date to check it.",
        "At the review, ask whether your chosen goal addresses something you have observed. A relevant capability gap or a credible adjacent option gives you a firmer basis for action than a broad conclusion about AI and your occupation."
      ]
    }
  ],
  "sources": [
    {
      "title": "Statistics Canada, Hiring and job separation rates in the era of generative artificial intelligence: Early evidence, Tahsin Mehdi and Marc Frenette",
      "url": "https://www150.statcan.gc.ca/n1/pub/36-28-0001/2026010/article/00003-eng.htm",
      "date": "28 October 2026"
    }
  ],
  "related": [
    "will-ai-replace-my-job",
    "anthropic-junior-hiring-ai-entry-level-work"
  ]
},

{
  "slug": "linkedin-ai-skills-career-plan",
  "title": "What LinkedIn’s AI Skills Data Means for Your Career",
  "description": "Explore what LinkedIn’s AI literacy findings mean for your career, then turn a relevant strength or capability gap into a practical development goal.",
  "category": "Jobs and Careers in the AI Era",
  "type": "News reflection",
  "date": "2026-11-03",
  "readTime": "4 min read",
  "intro": "AI literacy deserves a place in your career plan. LinkedIn’s latest figures associate it with substantially better hiring and promotion outcomes, alongside growing employer demand. For workers thinking about their next move, that gives a practical reason to assess how well their own AI capability fits the opportunities they want.",
  "profiles": [
    "relationship-workers",
    "analysts"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues discussing a document beside a laptop",
    "width": 1594,
    "height": 986
  },
  "sections": [
    {
      "heading": "A substantial career advantage in the data",
      "paragraphs": [
        [
          "In its ",
          {
            "text": "27 October 2026 announcement",
            "href": "https://news.linkedin.com/2026/linkedin-data-shows-where-opportunity-is-emerging-as-work-changes"
          },
          ", LinkedIn reports that members listing AI literacy skills are 78% more likely to be hired than those without them. It also reports an 11% advantage in the likelihood of promotion."
        ],
        "It also reports roughly 65% growth over the preceding year in the share of job postings requiring AI literacy. Employers seek these skills in fields including marketing, project management and administration.",
        [
          "LinkedIn’s ",
          {
            "text": "Work & AI Pulse",
            "href": "https://pulse.linkedin.com/reporting-ai"
          },
          " distinguishes people building AI from those using it in everyday work. Its data draw on profiles and job postings, with members reporting their own skills and experience."
        ],
        "I read the combination of rising demand and better observed outcomes as a strong reason to take AI literacy seriously as a career asset. The useful next question is where that capability could strengthen your contribution."
      ]
    },
    {
      "heading": "Connect the advantage to your profession",
      "paragraphs": [
        "Start with work you want to do. A role might require you to use AI to investigate information, improve a customer response or develop a useful proposal. Each calls for professional knowledge as well as proficiency with a tool.",
        "Look at relevant vacancies and progression criteria. Which AI responsibilities appear, and what would you need to demonstrate? Compare them with work you have actually done. You may find an existing strength that you have barely mentioned, or a gap worth making your next development priority."
      ]
    },
    {
      "heading": "Turn a capability gap into a goal",
      "paragraphs": [
        "As a hypothetical example, imagine Leah, an account manager interested in more senior customer-success work. The vacancies she is considering mention AI-assisted customer insights. She knows her customers well and uses AI for meeting summaries, but has little experience turning AI-supported analysis into a service decision.",
        [
          "Her work as a ",
          {
            "text": "Relationship Worker",
            "href": "/profiles/relationship-workers/"
          },
          " gives her a starting point: she understands customer priorities and can negotiate an agreed response. In her ",
          {
            "text": "AI-Era SWOT",
            "href": "/framework/#personal-swot"
          },
          ", she identifies an Opportunity to combine that knowledge with AI, alongside a gap in her analytical use of the tools."
        ],
        "She agrees one account review with her manager. Using an approved tool and permitted customer records, she groups recurring complaints. Pricing is a prominent theme. Leah checks the underlying messages and speaks with the customer and delivery team. A promised rollout has stalled, leaving the customer paying for a service they cannot fully use.",
        "She adds that context to the analysis and compares recovery options. The customer wants the full rollout immediately; the delivery team has limited training capacity. Leah negotiates a phased plan both can accept. At the follow-up, she checks whether the rollout has progressed and the complaint is being resolved.",
        [
          "Her goal now has a clear purpose: develop AI-assisted customer analysis that leads to a useful service action. She is developing the ",
          {
            "text": "Analyst",
            "href": "/profiles/analysts/"
          },
          " part of her role while building on her customer relationships. The review gives her evidence to discuss when seeking greater responsibility, including how she framed the problem, used AI and followed through."
        ]
      ]
    },
    {
      "heading": "Choose one priority for your own plan",
      "paragraphs": [
        "Pick one role or progression opportunity you want. Then:"
      ],
      "bullets": [
        "Identify the capability: translate its AI requirement into a piece of work and the result it should support.",
        "Assess your position: put relevant experience or a specific gap into your SWOT. Keep the evidence beside your judgement.",
        "Set one goal: develop the missing capability, or make an existing strength visible through a concrete example and informed feedback."
      ]
    },
    {
      "paragraphs": [
        [
          "If the requirement is unclear, identify someone familiar with that work or a reliable published example. Check it within a week before choosing your goal. If you need independent practice, ",
          {
            "text": "Which AI Skill Should You Learn for Your Next Role?",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          " offers a way to start with a useful project."
        ],
        "Managers can support this by explaining which AI capabilities matter for progression and giving staff a suitable assignment with feedback. Agree what a good result looks like and allow time for learning and review.",
        "At your next development review, assess whether the work improved and what you can now demonstrate. That gives you a concrete basis for deciding which opportunity to pursue or which capability to develop next."
      ]
    }
  ],
  "related": [
    "which-ai-skill-learn-next-role",
    "ai-job-change-career-progression",
    "show-your-value-ai-assisted-developer"
  ],
  "sources": [
    {
      "title": "LinkedIn, LinkedIn data shows where opportunity is emerging as work changes",
      "url": "https://news.linkedin.com/2026/linkedin-data-shows-where-opportunity-is-emerging-as-work-changes",
      "date": "27 October 2026"
    },
    {
      "title": "LinkedIn, Work & AI Pulse: definitions and methodology",
      "url": "https://pulse.linkedin.com/reporting-ai",
      "date": "labelled updated September 2026; checked 3 November 2026"
    }
  ]
},
{
  "slug": "realistic-expectations-ai-productivity",
  "title": "Set Realistic Expectations for AI Productivity",
  "description": "AI productivity gains take time to establish. Learn how trials and workflow improvements can make later runs more efficient.",
  "category": "AI and Workplace Change",
  "type": "Opinion",
  "date": "2026-11-02",
  "readTime": "3 min read",
  "intro": "AI can make work faster. Expecting that improvement as soon as a tool is introduced can put pressure on a team before it has had time to make the tool useful. I think employers should treat early use as a period of testing and adjustment, with productivity expectations based on what the work actually demonstrates.",
  "profiles": [
    "analysts"
  ],
  "heroImage": {
    "src": "/everyday-work-audit.webp",
    "alt": "An analyst mapping a work process beside a laptop",
    "width": 1594,
    "height": 986
  },
  "sections": [
    {
      "heading": "A fast first draft can set the wrong expectation",
      "paragraphs": [
        "Seeing a report appear in seconds makes an earlier deadline or a higher output target look reasonable. Yet that first result may depend on carefully prepared information and leave parts of the task unfinished. Turning the demonstration into a reliable process takes further work.",
        [
          "That effort can be overlooked. For its October 2026 ",
          {
            "text": "Botsitting Report",
            "href": "https://founderreports.com/botsitting-report/"
          },
          ", Founder Reports asked 2,052 employed US adults who used AI at work at least weekly about their experience. Of the 1,693 who reported spending time overseeing AI, 34.5% said their employer did not factor that time into their workload."
        ],
        "I would allow for the effort of getting an AI-assisted process working before counting on its savings. The first few attempts may involve learning the tool, improving its inputs and adjusting how work moves through it. Those attempts need time in the plan, with a clear aim of making later runs more efficient."
      ]
    },
    {
      "heading": "What that adjustment can look like",
      "paragraphs": [
        "Consider a hypothetical analyst, Maya, testing an approved AI tool for a monthly supplier comparison used in contract-renewal decisions. The draft appears quickly, but an old spreadsheet causes it to assess deliveries against outdated contract terms.",
        "Maya uses the finding to improve the workflow. It now draws on maintained contract records and applies the terms valid on each delivery date. Missing or conflicting information goes to purchasing through an exception list. She saves the changes and tests them against previous deliveries before the next reporting cycle.",
        [
          "The next trial handles routine records correctly and separates unresolved cases. Maya spends less time correcting the comparison. For ",
          {
            "text": "Analysts",
            "href": "/profiles/analysts/"
          },
          ", knowledge of the data and the decision can therefore help create a more efficient, repeatable process."
        ],
        "The first draft’s speed was promising. The improvement work made that promise more useful. Expecting the full saving immediately would have left little room for this adjustment."
      ]
    },
    {
      "heading": "Give the trial realistic expectations",
      "paragraphs": [
        "Managers should agree what the trial is meant to improve and give people time and support to refine it. Access to better data or help configuring the tool may be needed before a faster result becomes dependable.",
        "For one recurring task, agree:"
      ],
      "bullets": [
        "Intended gain: a quicker completed task, fewer corrections or another useful improvement, with quality maintained.",
        "Trial period: enough comparable runs to test the approach, with time between them to make changes.",
        "Review point: assess whether recurring effort is falling, including exceptions and checking, without transferring extra work to colleagues."
      ]
    },
    {
      "paragraphs": [
        "The expectation should be progress across those trials. Repeatedly fixing the same output leaves the underlying problem in place. Use each trial to improve what the next run receives or how it operates, so the effort invested can reduce later intervention.",
        "Patience also needs a limit. If targeted changes produce little improvement, reconsider the tool or narrow its role. Separate the initial setup effort from recurring work when judging whether the likely saving warrants further investment.",
        [
          "Once repeated runs show a reliable gain, there is a basis for changing deadlines or ",
          {
            "text": "deciding how to use the time saved",
            "href": "/blog/where-does-ai-saved-time-go/"
          },
          ". Greater output, better service or less overtime may all be worthwhile. Give the team a chance to establish that gain before making it an expectation."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "Founder Reports, Botsitting Report",
      "url": "https://founderreports.com/botsitting-report/",
      "date": "October 2026"
    },
    {
      "title": "Founder Reports, Botsitting Report (full report)",
      "url": "https://founderreports.com/wp-content/uploads/2026/10/Botsitting_Report_2026_FR.pdf",
      "date": "October 2026"
    }
  ],
  "related": [
    "where-does-ai-saved-time-go",
    "how-ai-is-changing-everyday-work"
  ]
},

{
  "slug": "does-workplace-need-ai-council",
  "title": "Does Your Workplace Need an AI Council?",
  "description": "Microsoft’s six AI councils connect priorities, delivery and accountability. What can large enterprises learn, and how could smaller teams adapt the model?",
  "category": "AI Policy, Risk and Workplace Culture",
  "type": "News reflection",
  "date": "2026-10-30",
  "readTime": "5 min read",
  "intro": [
    "On 29 October, Microsoft published ",
    {
      "text": "a playbook for deploying AI through employee councils",
      "href": "https://www.microsoft.com/insidetrack/blog/deploying-ai-with-employee-councils-an-it-playbook-from-microsoft/"
    },
    ". Its internal IT organisation uses connected councils to guide AI adoption across the enterprise. I think the model offers a useful way to examine how AI decisions fit together, whether you work in a large organisation or a smaller team."
  ],
  "profiles": [
    "professional-advisors"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues discussing a decision beside a blank whiteboard",
    "width": 1594,
    "height": 986
  },
  "sections": [
    {
      "heading": "How Microsoft organises the work",
      "paragraphs": [
        [
          "Microsoft had already described its approach in ",
          {
            "text": "a June account",
            "href": "https://www.microsoft.com/insidetrack/blog/guiding-our-ai-deployment-with-a-set-of-employee-councils/"
          },
          ". The new playbook explains six connected council responsibilities:"
        ]
      ],
      "bullets": [
        "Strategy: choose AI priorities and investments against business goals.",
        "Enablement: give teams shared practices, technical support and learning through an AI Center of Excellence.",
        "Data: establish standards for information quality, access and ownership.",
        "Continuous improvement: examine the process and improve the work before automating it.",
        "Responsible AI and compliance: bring standards, risk assessment and review into delivery.",
        "Measurement: define expected value, track results and use findings to guide further investment."
      ]
    },
    {
      "heading": "Why the connections matter at enterprise scale",
      "paragraphs": [
        "Microsoft keeps product teams responsible for delivery while its councils provide direction and shared support. Its data approach combines local ownership with common standards. That gives different parts of the organisation a role in decisions that reach beyond a single project.",
        "Microsoft is sharing its experience as both an employer and an AI supplier. My reading is that the connections between these responsibilities are the most useful part to examine. In a large enterprise, one team may identify a promising use while another controls the data, budget or specialist expertise needed to make it work.",
        "A proposal can therefore need several decisions before it can progress. Which result takes priority? Can another team reuse what is being built? Who will maintain the information and assess the risks? A connected council model gives those questions a route to people with the relevant authority.",
        "For an enterprise adopting this approach, I would make those routes explicit. Agree which choices belong to each council, how shared decisions are resolved and what delivery teams can decide themselves. Check whether the arrangement helps projects progress, including when a sensible decision is to change or stop one."
      ]
    },
    {
      "heading": "An example: connecting two proposed AI assistants",
      "paragraphs": [
        "As a hypothetical example, imagine two divisions of a large employer proposing AI assistants for staff policy questions. Central IT can provide a shared platform, but the divisions have different policies and employee arrangements. Each proposal looks reasonable on its own; together they raise choices about investment, shared support and local responsibility.",
        [
          "An HR adviser, doing ",
          {
            "text": "Professional Advisor",
            "href": "/profiles/professional-advisors/"
          },
          " work, identifies where an answer depends on location or individual circumstances. She proposes general policy explanations linked to current sources, with personal cases referred to the appropriate HR team. This defines a service boundary that both divisions can test."
        ],
        "The strategy group agrees to fund a shared pilot. The enablement team helps the divisions reuse the platform, while policy owners agree which sources apply to each group of staff. Responsible AI reviewers examine access and referral arrangements with the delivery team. The adviser remains responsible for the policy guidance; the project owner remains responsible for delivering the pilot.",
        [
          "Staff help test whether the answers and referrals are useful. The ",
          {
            "text": "guide to talking with staff about AI",
            "href": "/blog/how-employers-should-talk-about-ai/"
          },
          " develops that conversation. At review, the project compares answer quality, unresolved questions and staff feedback alongside the maintenance and checking effort. Those findings inform whether to expand, revise or stop the service. The councils connect the decisions; the teams carry out the work."
        ]
      ]
    },
    {
      "heading": "A lighter version for smaller companies and teams",
      "paragraphs": [
        "In a smaller workplace, I would combine these responsibilities in an existing management or team meeting. A named owner with authority over priorities and resources can work with the workflow owner and the person supporting the AI tool. One person may cover several functions, with outside expertise brought in when needed.",
        "For the same policy-assistant idea, the business owner, HR adviser and technical contact could agree the scope, sources and support in one discussion. They would still need to decide what the assistant may do, who maintains it and how results will be reviewed. Keep those decisions in the notes people already use.",
        "This is my suggested adaptation: retain the responsibilities and reduce the organisational layers. If shared decisions repeatedly stall or several teams compete for the same resources, a dedicated group may become useful. Keep urgent problems on a direct route to someone who can act."
      ]
    },
    {
      "heading": "Check how the model would work where you are",
      "paragraphs": [
        "Choose one AI initiative already under discussion. Trace the decisions it needs from proposal through delivery and review. In a large enterprise, ask which councils or existing bodies own those decisions and how they connect. In a smaller company, identify the people who can cover the same responsibilities.",
        "Leave that discussion with a named decision-maker, the next decision required and a review date. Check for gaps in ownership, repeated referrals and unnecessary approval steps. Look at the quality of the result and the staff effort needed to sustain it. That gives you a practical basis for deciding whether your current structure needs strengthening or simplifying."
      ]
    }
  ],
  "sources": [
    {
      "title": "Microsoft Inside Track, Deploying AI with employee councils: An IT playbook from Microsoft",
      "url": "https://www.microsoft.com/insidetrack/blog/deploying-ai-with-employee-councils-an-it-playbook-from-microsoft/",
      "date": "29 October 2026"
    },
    {
      "title": "Microsoft Inside Track, Guiding our AI deployment with a set of employee councils",
      "url": "https://www.microsoft.com/insidetrack/blog/guiding-our-ai-deployment-with-a-set-of-employee-councils/",
      "date": "18 June 2026"
    }
  ],
  "related": [
    "how-employers-should-talk-about-ai",
    "staff-challenge-ai-decisions-work",
    "when-ai-goes-wrong-who-can-pause-it"
  ]
},

  {
    "slug": "use-ai-to-challenge-your-thinking-at-work",
    "title": "Use AI to Challenge Your Thinking at Work",
    "description": "Use AI to question assumptions, uncover possible blind spots and test your thinking before making a decision at work.",
    "category": "Human Value, Skills and Leadership",
    "type": "Coaching",
    "date": "2026-10-29",
    "readTime": "5 min read",
    "profiles": [
      "digital-builders"
    ],
    "heroImage": {
      "src": "/employers-ai-conversation.webp",
      "alt": "Four colleagues discussing their work beside a whiteboard",
      "width": 1594,
      "height": 986
    },
    "intro": "You have looked at the problem and reached a conclusion. Before you act, what might you have missed? AI can help you question an assumption, consider another explanation and work out what you need to check. The useful result is a better-informed decision about your work.",
    "sections": [
      {
        "heading": "Make room for another explanation",
        "paragraphs": [
          [
            "In ",
            {
              "text": "a 2026 study of software engineering students",
              "href": "https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ESEM.2026.31"
            },
            ", participants described using AI to prepare ideas for discussions. One student used it to make an angry message more measured before sending it. Students also described unresolved difficulties with communication, uneven participation and feedback in their teams."
          ],
          "The research drew on interviews and written reflections from 116 students in project-based courses in Canada and Germany. Some students preferred to keep AI out of interpersonal problems. Their experiences suggest a useful question for our own work: how might AI help us prepare our thinking before we make a decision or speak with someone else?",
          "The way you describe a situation to AI shapes the answer you receive. If you ask it to help you persuade a colleague to stop delaying work, you have already decided what the problem is. You might also reach a premature conclusion about a customer complaint or a proposed change. Before asking AI to support your answer, invite it to challenge your reasoning."
        ]
      },
      {
        "heading": "Ask AI to challenge your thinking",
        "paragraphs": [
          "Choose a decision or problem you are working on. Write down what you have observed, the conclusion you are leaning towards and what you want to achieve. Use an approved tool and follow your workplace’s rules about information you can share. You can describe the situation without names or confidential details.",
          "Then ask the tool to challenge your account:"
        ],
        "bullets": [
          "Which parts of my account are observations, and which are assumptions?",
          "What other explanations could fit the facts? What information would help me tell them apart?",
          "What might I be overlooking, and what should I check before deciding?"
        ]
      },
      {
        "paragraphs": [
          "Treat its suggestions as possibilities. AI can propose a blind spot, but it can also miss one or invent a plausible explanation. Check the ideas against records, results or the people involved. The aim is to improve your decision, not simply accept a different answer."
        ]
      },
      {
        "heading": "When the delay has another cause",
        "paragraphs": [
          "Imagine Nina, a developer who has used AI to build a feature allowing customers to change their delivery date. The code passes its tests, but Sam keeps returning it for changes. Nina wants to ask Sam for faster approval. She uses AI to draft a polite message, then asks it to challenge her assumption that he is holding up the release.",
          "The tool suggests several possible explanations and helps her prepare a question: ‘What is still preventing you from approving this?’ When Nina asks, Sam explains that he is reviewing against a restriction she has not seen.",
          "Sales expects customers to change delivery dates after an order is confirmed. Operations can only guarantee changes before delivery planning begins. Nina has built the feature around the sales request; Sam has been checking it against the operational limit. Neither has authority to settle the difference.",
          "Now they have a different question: what can the business promise customers? They use AI to compare a smaller launch with a later release that supports changes after planning. They take the options to the delivery owner, who agrees to launch with the earlier cut-off and to explain it to customers. Nina updates the feature and its tests; Sam reviews against the agreed criteria.",
          [
            "For ",
            {
              "text": "Digital Builders",
              "href": "/profiles/digital-builders/"
            },
            ", this is part of delivering reliable work: uncovering the requirement, testing what the system should do and getting a decision when commitments conflict. AI can help examine the options once the relevant information is available. Nina's question brought that information into the discussion."
          ]
        ]
      },
      {
        "heading": "Turn the challenge into a better decision",
        "paragraphs": [
          "Once you have considered alternatives, decide what would make a material difference to your next move. Nina needed to understand Sam’s review; another situation might call for checking a customer record, testing a proposed change or comparing costs with a colleague.",
          "If the evidence supports your original conclusion, you may be ready to act. If it points elsewhere, revise your plan. If you still do not know, identify who or what can provide the missing information and set a date to check it. Where a decision needs someone else’s authority, bring them the options and the trade-off.",
          "Managers can help by making the decision owner clear and giving colleagues time to resolve uncertainty. A faster AI draft does not settle a requirement, and an urgent deadline can make review harder if people are still working to different expectations."
        ]
      },
      {
        "heading": "Check whether your thinking improved",
        "paragraphs": [
          "After you act, look at the result you wanted to improve. Did the decision resolve the problem? Did you avoid a correction, discover a constraint sooner or find a better option? Ask the people affected whether the change worked for them.",
          "If the outcome falls short, revisit the assumption and the evidence you used. You may need a different source, a conversation or a smaller test. If the challenge helped, keep the question that opened up your thinking for the next decision.",
          [
            "For a wider look at judging AI output, ",
            {
              "text": "How Much Should You Trust AI at Work?",
              "href": "/blog/how-much-trust-ai-at-work/"
            },
            " explores how to match your confidence to the task and the evidence available."
          ]
        ]
      }
    ],
    "sources": [
      {
        "title": "Isabella Graßl, How Students Construct Human–AI Boundaries in Software Engineering Teamwork",
        "url": "https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ESEM.2026.31",
        "date": "5 October 2026"
      }
    ],
    "related": [
      "how-much-trust-ai-at-work",
      "which-human-skills-become-more-valuable",
      "ai-agent-workplace-context"
    ]
  },
{
  "slug": "gender-education-gap-ai-jobs-career-plan",
  "title": "The Gender Gap in AI-Exposed Jobs: What It Means for Your Career Plan",
  "description": "Pew’s gender and education findings raise questions about how AI could reshape demand for work. Use them to sharpen your personal SWOT and career plans.",
  "category": "AI Job News and Current Affairs",
  "type": "News reflection",
  "date": "2026-10-28",
  "readTime": "6 min read",
  "intro": "Women and men are experiencing different employment outcomes in occupations exposed to AI. New US research from Pew finds a gap that is particularly marked among workers without a bachelor’s degree. I think that finding deserves more attention in career planning: the work AI can help with is only part of the picture. We also need to consider whose work is under pressure and what options they can realistically reach.",
  "profiles": [
    "administrative-operators"
  ],
  "heroImage": {
    "src": "/job-risk-reflection.webp",
    "alt": "A woman holding a notebook considering two paths",
    "width": 1594,
    "height": 987
  },
  "sections": [
    {
      "heading": "What Pew found",
      "paragraphs": [
        [
          "Pew’s ",
          {
            "text": "22 October analysis",
            "href": "https://www.pewresearch.org/short-reads/2026/10/22/men-are-experiencing-more-job-growth-than-women-in-ai-exposed-occupations/"
          },
          " compares US employment in 2017–19 with January 2023–June 2026. It examines how women’s and men’s employment growth within occupations relates to the extent AI can perform or assist their work."
        ],
        "As AI exposure rises, employment growth is stronger for men than women. The gap is concentrated among people without a bachelor’s degree. Among degree holders, neither group’s employment growth has a statistically significant relationship with increasing exposure.",
        "Pew also describes the different work people do. Women without degrees often work in secretarial, reception and customer-service roles with greater exposure. Men with similar education are more concentrated in lower-exposure physical work. That occupational context sits alongside the study’s comparison within occupations.",
        "These are employment patterns spanning years of economic change. How much AI contributed to the differences remains an open question."
      ]
    },
    {
      "heading": "Growth can conceal a very different experience",
      "paragraphs": [
        "The first implication is that growth in AI-exposed occupations gives us an incomplete picture of who is doing well. The gender and education findings reveal differences that disappear in a single total. A growing occupation may still offer a difficult outlook for some of the people working in it.",
        "For personal planning, I would look beyond a forecast for a whole profession. Different responsibilities, levels of seniority and parts of an industry may face different demand. Those are possible places to investigate the gap Pew identifies. The research leaves its explanation open.",
        [
          "This also changes how I would read a reassuring headline about AI creating work. New demand matters, but so does ",
          {
            "text": "the route from someone’s current position to that work",
            "href": "/blog/mckinsey-ai-jobs-career-transition-2026/"
          },
          ". A vacancy requiring experience or qualifications they cannot quickly acquire offers limited help with an immediate loss of demand."
        ]
      ]
    },
    {
      "heading": "What the education difference might mean",
      "paragraphs": [
        "The education pattern makes me question the idea that all work involving information will follow the same path. AI might help someone deliver more specialist work while allowing another employer to consolidate routine work into fewer roles. Both situations can involve substantial AI exposure, with very different consequences for demand.",
        "That is one possible interpretation worth testing against changes around us. A degree may be associated with different responsibilities, sectors or options for moving jobs. We would need more evidence to explain why the gender pattern differs by education.",
        "I would therefore be cautious about making another qualification the automatic response. The useful question is what a qualification would let you do or access. Does it open a credible route to work with demand, or would you still face the same problem after completing it?"
      ]
    },
    {
      "heading": "A future in which existing divisions become sharper",
      "paragraphs": [
        "One possibility is that AI reinforces divisions already present in the labour market. People able to use it in work with growing demand may gain further options. People whose routine work shrinks may face a harder move, especially if the next opportunity requires credentials, time or money they lack. The gender pattern makes the distribution of that pressure worth watching.",
        [
          "There are other possible paths. AI assistance could ",
          {
            "text": "make unfamiliar tasks more accessible",
            "href": "/blog/ai-expands-skills-changes-specialist-value/"
          },
          " and reduce some barriers to a move. As the tools improve, they could also change demand for work that currently looks well positioned. Today’s education pattern gives us a reason to examine our assumptions about the future, rather than settle on one forecast."
        ],
        "For a personal plan, I would consider two situations: AI mainly helps people do their existing work, or it enables an employer to meet demand with fewer people. What would strengthen your position in each? The answer will depend on the work, the employer and your starting point."
      ]
    },
    {
      "heading": "Turning that view into a personal SWOT",
      "paragraphs": [
        [
          "As a hypothetical example, imagine Leila, an administrator without a degree. Managers have begun using an approved AI tool to prepare routine documents themselves, and requests to her have fallen. Her work fits the ",
          {
            "text": "Administrative Operators",
            "href": "/profiles/administrative-operators/"
          },
          " profile. The change gives her a specific reason to review her position."
        ],
        "Leila knows where requests get stuck and which exceptions lead to delays. She has resolved cases where two departments applied conflicting requirements. She wonders whether that experience could help improve the process as more colleagues use AI.",
        "Her SWOT can distinguish what she has observed from what she still needs to establish:"
      ],
      "bullets": [
        "Strength: knowledge of the process and evidence of resolving exceptions. She can describe a real case and the result she helped achieve.",
        "Weakness: limited experience analysing the wider pattern of delays. She needs to find out how much that skill matters for the work she wants to pursue.",
        "Opportunity: helping investigate and improve the AI-assisted process, if her employer needs that contribution. She could use an approved tool to explore anonymised delay records and check its suggestions against actual cases.",
        "Threat: fewer requests may reduce demand for her current role. A degree requirement in potential next roles could also restrict her options."
      ]
    },
    {
      "paragraphs": [
        "Her next step is to check whether process improvement is a real need and what evidence would qualify her to contribute. She can discuss one small investigation with the person responsible for the process. If agreed, she would check whether the proposed change reduces delays and rework, including any extra checking it creates for colleagues.",
        "If the organisation has little need for that work, or entry requirements rule out a near-term move, she needs to explore another route. Her operational experience remains useful evidence; she still has to find where someone needs it."
      ]
    },
    {
      "heading": "Revisit one assumption in your own plan",
      "paragraphs": [
        [
          "Use the gender and education findings to question how well a broad employment trend describes your position. In your ",
          {
            "text": "personal AI-Era SWOT",
            "href": "/framework/#personal-swot"
          },
          ", connect a possible change in demand to the work you actually do. Then examine the skills, evidence and access you would need for an opportunity you are considering."
        ],
        [
          "The questions in ",
          {
            "text": "Will AI Replace My Job?",
            "href": "/blog/will-ai-replace-my-job/"
          },
          " can help you separate changes you have observed from assumptions about demand. Choose one assumption that could change your plan. Write what supports it, what is still unknown and who or what could help you check it. Set a date for that check, then use the answer to choose your next action. A broad trend becomes useful when it helps you investigate a decision you can actually make."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "Pew Research Center, Men Are Experiencing More Job Growth Than Women in AI-Exposed Occupations",
      "url": "https://www.pewresearch.org/short-reads/2026/10/22/men-are-experiencing-more-job-growth-than-women-in-ai-exposed-occupations/",
      "date": "22 October 2026"
    },
    {
      "title": "Pew Research Center, Technical Appendix: data, exposure measures and statistical model",
      "url": "https://www.pewresearch.org/wp-content/uploads/sites/20/2026/10/SR_26.10.22_ai-work-gender_appendix.pdf",
      "date": "22 October 2026"
    }
  ],
  "related": [
    "will-ai-replace-my-job",
    "how-ai-is-changing-everyday-work"
  ]
},

{
  "slug": "how-to-ask-about-ai-job-interview",
  "title": "How to Ask About AI in a Job Interview",
  "description": "Ask how AI shapes the work, responsibilities and learning in a prospective role, then consider whether it fits your career aspirations.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Knowledge / Advice",
  "date": "2026-10-27",
  "readTime": "5 min read",
  "intro": "When an interviewer asks whether you have any questions, AI is worth discussing. You may already know which tools the company uses. What you still need to understand is how those tools shape the work you would do, what you would be responsible for and where the role could take you.",
  "profiles": [
    "output-creators"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues discussing work beside a blank whiteboard",
    "width": 1594,
    "height": 986
  },
  "sections": [
    {
      "callout": true,
      "heading": "Five questions you can take into the interview",
      "steps": [
        "How does the team use AI in this role, and could you walk me through a recent assignment where it made a difference?",
        "When AI contributes to the work, which decisions would I own, and where would I need someone else’s agreement?",
        "As the team has introduced AI, how have you changed delivery expectations and allowed for checking or improving the workflow?",
        "Which capabilities would you expect me to develop over the next year as AI changes the work, and how would you support that?",
        "How do people here handle disagreement about an AI recommendation?"
      ]
    },
    {
      "heading": "Start with the work you want to grow into",
      "paragraphs": [
        [
          "ZipRecruiter’s ",
          {
            "text": "26 October AI Worker Report",
            "href": "https://www.ziprecruiter-research.org/economic-insights-research/2026-ai-worker-report"
          },
          " found differing preferences about AI in a future job: 30.5% of respondents wanted less involvement and 20.4% wanted more. Its September online survey covered more than 1,500 US workers. Those preferences sit alongside reported benefits from AI, including greater enjoyment of work."
        ],
        "I think the useful next question is what someone wants to change about their working life. More AI might mean help with repetitive tasks, or more time reviewing generated output. The work behind the label matters.",
        [
          "Before an interview, consider the work you want to do more of, the responsibility you want to grow into and the experience you need. Your ",
          {
            "text": "personal AI-Era SWOT",
            "href": "/framework/#personal-swot"
          },
          " can help connect those ambitions to your current strengths, gaps and changing demand."
        ],
        "Choose questions that suit the opportunity and interview stage. A prospective manager should be able to discuss the work in more detail than an initial recruiter."
      ]
    },
    {
      "heading": "“Could you walk me through a recent assignment?”",
      "paragraphs": [
        "You might begin: “How does the team use AI in this role, and could you walk me through a recent assignment where it made a difference?”",
        "Find out which parts AI handled and what the person did before and after. Compare that with your interests: would you investigate problems, improve workflows or mainly operate an established process? A list of tools tells you little about how you would spend your time."
      ]
    },
    {
      "heading": "“What would I be responsible for deciding?”",
      "paragraphs": [
        "Ask: “When AI contributes to the work, which decisions would I own, and where would I need someone else’s agreement?” A useful follow-up is: “What happened on a recent occasion when the output needed changing?”",
        "The answer may describe checking drafts, investigating unclear requirements or recommending an approach. Consider whether those responsibilities fit your development goals, and whether you would have the information and support to exercise them.",
        "Also ask how people handle disagreement about an AI recommendation. Listen for who investigates the issue and who makes the final call. That can help you understand both the judgement expected and the authority attached to the role."
      ]
    },
    {
      "heading": "“How have expectations changed with AI?”",
      "paragraphs": [
        "Ask: “As the team has introduced AI, how have you changed delivery expectations and allowed for checking or improving the workflow?”",
        "Find out what counts as a good result and how the team handles the review and decisions that follow faster production. Ask about corrections, approval queues and staff feedback. A recent adjustment can show how the manager responds when the work takes more effort than expected."
      ]
    },
    {
      "heading": "“What could I learn here as the work changes?”",
      "paragraphs": [
        "Ask: “Which capabilities would you expect me to develop over the next year as AI changes the work, and how would you support that?”",
        "Explore the support your goal needs: practice on real assignments, feedback from experienced colleagues or opportunities for wider responsibility. If improving AI workflows interests you, ask who can propose changes and how the team tests them.",
        "Ask how someone in the team has progressed as the work changed. A course may be useful, but your aspiration might also require the chance to make decisions and learn from their consequences."
      ]
    },
    {
      "heading": "How the questions work together",
      "paragraphs": [
        [
          "As a hypothetical example, imagine Maya, a communications writer spending much of her time reviewing AI-generated variations. She wants to develop audience research and editorial judgement in her work as an ",
          {
            "text": "Output Creator",
            "href": "/profiles/output-creators/"
          },
          "."
        ],
        "At an interview, “We use AI throughout content production” initially sounds like more of the same. She asks about a recent campaign. The manager describes a writer interviewing customers, exploring messages with AI and recommending one to test. Maya follows up on who chose the direction and how the team assessed the result.",
        "She then asks how often writers do that research, how production targets leave room for it and what support she would receive to lead a campaign. Together, the answers help her assess whether the role could develop the capabilities she wants. She still needs to weigh the rest of the job."
      ]
    },
    {
      "heading": "Use the conversation to assess the whole opportunity",
      "paragraphs": [
        "Afterwards, compare what you heard with your aspirations. Identify the work that appeals to you, where you would stretch and what remains unclear. Keep the examples behind your impressions so you can follow up specifically.",
        "Weigh that picture alongside pay, colleagues, stability, flexibility and your other priorities. A worthwhile opportunity may involve compromises. Where an interviewer needs to check a detail, ask who could clarify it before you decide.",
        "If you are hiring, prepare to answer these questions through real assignments and development examples. Explain what is established, what the team is still testing and where the new person could influence the approach.",
        [
          "These questions also work in a development conversation with your current manager. Discuss the responsibility you want to grow into as AI changes the work. If you need ideas for independent practice, ",
          {
            "text": "Which AI Skill Should You Learn for Your Next Role?",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          " offers a starting point. You will know the conversation helped if you can explain how the opportunity fits your goals and what you still need to find out."
        ]
      ]
    },
    {
      "paragraphs": [
        [
          "If you are still preparing the application, see ",
          {
            "text": "how to show relevant AI experience on your CV",
            "href": "/blog/should-you-apply-job-advert-ai-skills/"
          },
          "."
        ]
      ]
    }
  ],
  "related": [
    "ai-job-change-career-progression",
    "which-ai-skill-learn-next-role",
    "show-your-value-ai-assisted-developer"
  ],
  "sources": [
    {
      "title": "ZipRecruiter Economic Research, Better Work, More to Learn: The 2026 AI Worker Report",
      "url": "https://www.ziprecruiter-research.org/economic-insights-research/2026-ai-worker-report",
      "date": "26 October 2026"
    }
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Collected the five interview questions in one place and linked to the CV example."
},

{
  "slug": "ai-expands-skills-changes-specialist-value",
  "title": "AI Expands Your Skills. What Happens to the Specialist?",
  "description": "The same AI capability can open up work for one person and threaten another. Use ADAPTOR to assess your position and test where you can create value.",
  "category": "AI and Workplace Change",
  "type": "Coaching",
  "date": "2026-10-26",
  "readTime": "6 min read",
  "intro": "AI can help you do work that previously required someone else’s expertise. That can be an exciting opportunity—until you are the person whose service is needed less. The same change looks different from each side. Understanding your own position is the starting point for deciding what to do next.",
  "profiles": [
    "analysts"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues discussing a document around a table, with a laptop and notes in front of them",
    "width": 1594,
    "height": 986
  },
  "sections": [
    {
      "heading": "New capabilities can change who does the work",
      "paragraphs": [
        [
          "A study published in Nature Human Behaviour on 26 October, ",
          {
            "text": "Generative AI and the temporary upskilling of knowledge workers",
            "href": "https://www.nature.com/articles/s41562-026-02566-6"
          },
          ", examined consultants attempting data science tasks outside their usual expertise. The analysis covered 487 consultants. Those given ChatGPT access and training performed better across coding, statistical understanding and prediction tasks than those using conventional online resources."
        ],
        "The experiment took place in March and April 2024 using GPT-4. It tested specific technical tasks, with the AI-assisted group’s overall performance remaining below the data scientist benchmarks. On a subsequent technical knowledge test without AI, the researchers found no evidence of an advantage for that group.",
        "The useful distinction is between being able to accomplish more with a tool and acquiring the expertise behind the work. AI-supported capability can still be valuable. It can also change which tasks you need to ask another person to perform.",
        [
          "That creates two personal questions: what work could you now take on, and which parts of your own work could others begin doing for themselves? The ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " provides a way to work through both: identify your Work Profile, build a personal AI-era SWOT, then turn a significant opportunity or threat into goals and action."
        ]
      ]
    },
    {
      "heading": "The opportunity: extending the work you can do",
      "paragraphs": [
        "As a hypothetical example, imagine Priya, a sales operations manager who regularly asks an analyst, Daniel, to investigate repeat purchasing. She knows the customers and commercial priorities, but combining order files and writing the analysis has usually required his help.",
        "Using an approved AI tool with data she is authorised to use, Priya can now generate code to combine those files and explore purchasing patterns. She can ask follow-up questions while investigating an account, rather than requesting another report each time.",
        [
          "In ADAPTOR terms, she is considering adding more ",
          {
            "text": "Analyst",
            "href": "/profiles/analysts/"
          },
          " work to her profile mix. That means interpreting evidence and supporting decisions, beyond producing a chart. Her desired capability is to answer a recurring commercial question reliably."
        ],
        "Her personal SWOT makes the opportunity more specific. She understands buying cycles and customer agreements—a strength. Her limited knowledge of analytical methods is a weakness. AI creates an opportunity to investigate more questions herself. A threat is that she becomes responsible for conclusions she cannot adequately assess.",
        "Priya chooses a short-term goal: within a month, reproduce one established repeat-purchasing analysis and use it to support a customer review. She starts with the agreed reporting definitions and a completed period for which a checked result already exists. She compares results and investigates differences before using the analysis in a new decision.",
        "AI can explain the code and suggest tests. Priya also needs to understand what the figures mean commercially. An annual customer agreement, for example, changes how she should interpret a long gap between orders. She checks those details against the account records and explains which customers warrant a follow-up.",
        "If the analysis agrees with the reference and helps the review, she can try another period. If she cannot explain a material difference, her next action is targeted training or an authorised review. The result tells her how far to extend the work."
      ]
    },
    {
      "heading": "The threat: when people need less of your service",
      "paragraphs": [
        "Daniel sees the same development from another position. Producing recurring reports is part of what he is paid to do. If managers can generate them independently, demand for that part of his work could fall. Asking him to help Priya take it over gives him a reason to worry about his own role.",
        "His SWOT needs an honest view of what remains valuable. More sophisticated analysis is also becoming accessible through AI. He needs to examine where his experience, relationships and judgement make a difference that would be difficult or costly for someone else to reproduce.",
        "In this imagined business, Daniel has worked across several regional sales teams. He knows how their targets influence reported results and has earned a reputation for challenging figures fairly. Managers will discuss awkward findings with him because he checks their explanation before drawing a conclusion. Those are strengths he has built through the work.",
        "The business wants to know whether a promotion creates additional sales or simply discounts purchases customers would have made anyway. AI can propose a method and analyse the available records. The harder problem is obtaining a credible comparison when sales teams have reasons to resist the test.",
        "Daniel sees an opportunity to take responsibility for that investigation: establish what evidence is missing, negotiate a workable test and bring a recommendation the budget owner can act on. His technical knowledge helps him recognise when a commercially convenient compromise would undermine the result. His relationships help him find an acceptable alternative."
      ]
    },
    {
      "heading": "Build on value that is difficult to reproduce",
      "paragraphs": [
        "Daniel sets a short-term goal: within six weeks, agree a test of the next promotion that will help the budget owner decide whether to repeat the discount.",
        "Regional managers resist withholding the offer from some customers because their sales targets are at stake. They propose choosing the comparison group themselves. Drawing on earlier campaigns, Daniel recognises that their choices could favour customers already likely to buy, making the result misleading.",
        "He uses AI to explore alternative designs, then draws on his relationships across the teams to negotiate a smaller, randomly assigned trial. The sales director agrees how participation will affect performance reviews. Daniel checks that the trial can still produce useful evidence.",
        "His contribution combines analytical judgement with the trust needed to resolve competing interests. AI supports the technical work; Daniel secures the commitments that make a credible test possible.",
        "At six weeks, he reviews whether the design and commitments are workable. After the promotion, he checks whether the evidence helped the budget decision and whether the benefit justified the teams’ effort.",
        "If the business values this contribution, his medium-term goal could be to take responsibility for evaluating major promotions. His SWOT may identify further training or relationship-building to support that move. If demand is weak, he needs to test another direction."
      ]
    },
    {
      "heading": "The transition needs a decision from management",
      "paragraphs": [
        "Priya’s opportunity and Daniel’s threat will not automatically resolve into a happy partnership. A manager who wants more self-service should discuss what work Daniel will stop, what contribution he can develop and how that contribution will be recognised. Training others should have an agreed place in his responsibilities.",
        "The manager also needs to account for review effort. Giving more people the ability to generate analyses can create more requests for specialist checks. A trial should assess the quality of decisions and the workload on both sides before increasing output expectations.",
        "Where there is no credible role for the proposed new contribution, Daniel needs a candid answer. His action plan can then include building options elsewhere."
      ]
    },
    {
      "heading": "Use the change to choose your next move",
      "paragraphs": [
        "Choose one task AI is making accessible to you, or to someone who currently depends on you. Work through the same sequence:"
      ],
      "bullets": [
        "Profile: identify the work involved and how it fits your current or desired profile mix.",
        "Personal SWOT: name your relevant strengths and gaps, then describe the specific opportunity or threat created by AI. For exposed work, ask what you contribute that would be difficult or costly to obtain through self-service.",
        "Goal: choose a near-term result that would test your proposed direction. State the task, the decision it should support and what successful work would look like.",
        "Action: run one bounded trial and set a review date. Use the result to decide whether to extend the work, develop a missing skill or explore another direction."
      ]
    },
    {
      "paragraphs": [
        "If you are unsure where demand is changing, spend the next week examining recent requests or speaking with the person who uses your work. By Friday 30 October, identify one concrete change to investigate. If your first trial shows little benefit, change the goal before investing in a larger transition.",
        "Priya and Daniel face the same technology from different starting points. Each needs a plan grounded in the work they can contribute and the value others need. Start with the change closest to your own work, and choose one action that will give you better evidence for your next decision."
      ]
    }
  ],
  "sources": [
    {
      "title": "Wiles and colleagues, Generative AI and the temporary upskilling of knowledge workers",
      "url": "https://www.nature.com/articles/s41562-026-02566-6",
      "date": "26 October 2026"
    },
    {
      "title": "Author-hosted manuscript, including methods and appendices",
      "url": "https://emmawiles.github.io/storage/reskill.pdf",
      "date": "Accessed 26 October 2026"
    }
  ],
  "related": [
    "ai-answer-learning-work",
    "which-ai-skill-learn-next-role",
    "ai-professional-advice-client-value"
  ]
},

{
  "slug": "ai-adoption-barriers-staff-resistance",
  "title": "Before Calling It AI Resistance, Check the Barrier",
  "description": "A stalled AI rollout can reflect resources, trust or fears about changing work. Understand both practical and human barriers before deciding how to respond.",
  "category": "AI Policy, Risk and Workplace Culture",
  "type": "Opinion",
  "date": "2026-10-23",
  "readTime": "6 min read",
  "profiles": [],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues discussing work beside a blank whiteboard",
    "width": 1594,
    "height": 986
  },
  "intro": "I would be cautious about describing a slow AI rollout as staff resistance. A manager needs to understand what is stopping the work, including the concerns people may struggle to say aloud. Unclear permission to use client information, a lack of time to learn and anxiety about losing a valued role need different responses. A useful adoption plan takes both practical and human difficulties seriously.",
  "sections": [
    {
      "heading": "Look beyond willingness to change",
      "paragraphs": [
        [
          "The European Commission’s ",
          {
            "text": "full October report on AI and automated management",
            "href": "https://webgate.ec.europa.eu/ebsm/api/public/deliverable/download?deliverableId=110055&doc=true"
          },
          " helps put the question in context. It draws on 12,826 interviews conducted in March and April 2026 with representatives of privately owned EU companies employing 1–749 people. The study covers AI and other automated systems."
        ],
        "Across the surveyed businesses, investment costs (50%), regulatory uncertainty (49%) and a lack of internal expertise (48%) were the most frequently cited important difficulties. Management distrust (37%), employee concerns about surveillance (33%) and other employee fears (31%) also featured. These are employers’ accounts of adoption barriers, including firms at different stages of use.",
        "The percentages describe how often employers named a difficulty. In a particular team, a less frequently reported concern may decide whether adoption works at all. An employer survey depends on what respondents recognise and are willing to discuss. I would leave room for concerns staff have not voiced, and for managers’ reluctance to acknowledge their own uncertainty.",
        "My reading is that an adoption plan needs to examine resources, suitability and people’s experience together. A reminder to embrace AI will not resolve an unfunded implementation. Buying a suitable tool will not, by itself, earn the confidence of the people expected to use it."
      ]
    },
    {
      "heading": "The obstacle can exist even when people want to proceed",
      "paragraphs": [
        [
          "Reported business experiences make that distinction more concrete. A ",
          {
            "text": "Federal Reserve Bank of San Francisco research brief",
            "href": "https://www.frbsf.org/wp-content/uploads/ai-adoption-among-small-businesses-cdrb202601.pdf"
          },
          ", published in July 2026, examined written responses to the 2024 US Small Business Credit Survey. More than 8,500 businesses answered its open question about current or planned AI use."
        ],
        "One respondent wanted to investigate AI but said the business lacked the resources and staff to do so. Another described interest in healthcare applications while struggling to find affordable options meeting its privacy requirements. These were business owners describing their circumstances in 2024.",
        "The researchers also found deliberate decisions against adoption, including concerns about accuracy and a preference for personal service. Their analysis distinguishes firms facing practical barriers from those that saw insufficient benefit. It treats those responses as individual accounts and leaves open whether some judgements reflected knowledge gaps.",
        "For a manager, that suggests a useful starting point: ask what would have to change for this particular use of AI to be worth trying. A cost problem needs an assessment of resources and likely value. A suitability concern needs examination of the proposed task and tool. General encouragement answers neither."
      ]
    },
    {
      "heading": "Ask for a specific obstacle and a decision",
      "paragraphs": [
        "Choose one piece of work where adoption has stalled. Ask the people doing it to show what happens when they try the proposed approach, or explain the step they cannot yet take. Examine the task and tool, then ask how the proposed change affects their confidence, responsibilities and working relationships.",
        "Then identify who can act on the answer. A manager may need to fund a more suitable service, obtain a decision from the person responsible for data use, or reconsider whether the task is worth changing. If the expected benefit is small beside the cost, postponing that use may be a reasonable decision.",
        [
          "For a question about whether a particular task is permitted, ",
          {
            "text": "Can You Use That AI Tool at Work?",
            "href": "/blog/can-you-use-ai-tool-at-work/"
          },
          " offers a way to frame it. When the obstacle is learning capacity, ",
          {
            "text": "AI Training Needs Time to Practise at Work",
            "href": "/blog/ai-training-time-practise-work/"
          },
          " develops the practical implications. Naming the obstacle helps the conversation reach someone who can resolve it."
        ]
      ]
    },
    {
      "heading": "Make room for concerns people may not say aloud",
      "paragraphs": [
        "Start by asking what people expect the change to mean for their work. Someone may worry about job security, being monitored or losing the part of the role in which they feel most capable. Another may fear looking incompetent while learning. A manager may be uneasy about overseeing a process they do not understand. I would treat these as possibilities to explore with the people involved.",
        "Offer a private conversation as well as a team discussion. Where concerns involve the line manager, make another route available through another manager, an employee representative or an appropriate support channel. Invite people to describe a specific concern without requiring them to perform enthusiasm for the rollout.",
        "Respond to what you hear. Explain what is decided about roles and monitoring, what remains open and who will decide. Avoid promises of job security that you cannot keep. If a worry concerns proposed changes to jobs, involve the appropriate employee and representative channels. A lesson in prompting will not answer that concern.",
        "When confidence or trust is the obstacle, let staff help choose a relevant task and examine the results with someone who can answer questions. Provide supported practice without public comparisons of who learns fastest. Show how errors can be raised and who can reconsider an AI-assisted decision. Managers should be willing to demonstrate their own learning and acknowledge where they need help.",
        "Then check whether people feel more able to use and question the tool. If concerns persist, ask what remains unresolved and act on it. Better participation and clearer reports of problems can tell you more than silence in a launch meeting."
      ]
    },
    {
      "heading": "There is still a place for clear expectations",
      "paragraphs": [
        "The reasonable objection is that some people will resist a useful change. Managers cannot leave every agreed improvement waiting indefinitely for universal enthusiasm. Workers also have a responsibility to develop skills as the work changes.",
        "I would support firmer learning expectations when the task is relevant, the tool is permitted and people have support and time to learn it. Managers should also have listened to concerns and explained what they can change. If supported use produces an acceptable result but someone still declines an agreed learning activity, the conversation can address that specific behaviour.",
        "Keep that discussion separate from judging whether someone sounds positive about AI. A colleague may remain anxious while making a serious effort to learn. The useful expectation is responsible participation, including raising problems when they arise."
      ]
    },
    {
      "heading": "Judge progress by the work that becomes possible",
      "paragraphs": [
        "End the discussion with a decision: what will be funded, clarified, tested or deferred, who owns it and when the team will review the result. Include the response to people’s concerns. If a trial goes ahead, examine the finished work and the effort needed to check it. Ask staff about confidence and workload as well as the output.",
        "For a worker, the useful contribution is a concrete account of what is stuck and what would allow a fair test. For a manager, it is a response that addresses that obstacle. I would judge the adoption plan by whether it enables useful work, rather than by how enthusiastic people sound about AI."
      ]
    }
  ],
  "sources": [
    {
      "title": "European Commission, Flash Eurobarometer 578: Workplace-related drivers and obstacles for adoption of AI and algorithmic management by SMEs and Mid-Caps — full report",
      "url": "https://webgate.ec.europa.eu/ebsm/api/public/deliverable/download?deliverableId=110055&doc=true",
      "date": "October 2026; released 14 October; fieldwork March–April 2026"
    },
    {
      "title": "Sanchez-Moyano, Holmes and Simms, AI Adoption Among Small Businesses: Qualitative Insights from the Small Business Credit Survey — full research brief",
      "url": "https://www.frbsf.org/wp-content/uploads/ai-adoption-among-small-businesses-cdrb202601.pdf",
      "date": "15 July 2026; responses collected September–November 2024"
    }
  ],
  "related": [
    "can-you-use-ai-tool-at-work",
    "ai-training-time-practise-work"
  ]
},

{
  "slug": "how-much-trust-ai-at-work",
  "title": "How Much Should You Trust AI at Work?",
  "description": "Executives report greater trust in AI than workers, even over their own judgement. How can both groups decide when AI output deserves their confidence?",
  "category": "Human Value, Skills and Leadership",
  "type": "Knowledge / Advice",
  "date": "2026-10-22",
  "readTime": "4 min read",
  "profiles": [
    "relationship-workers"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues considering a document together around a table",
    "width": 1594,
    "height": 986
  },
  "intro": "How readily do you trust an AI answer? New research from Charter finds a marked difference between executives and workers. Executives report greater trust in AI output, including a greater willingness to put it ahead of their own judgement. That makes trust a leadership question as well as a personal one: what gives you enough confidence to act on an AI result?",
  "sections": [
    {
      "heading": "Executives report much greater trust",
      "paragraphs": [
        [
          "Charter’s ",
          {
            "text": "AI Pulse research summary",
            "href": "https://www.charterworks.com/research/ai-pulse/"
          },
          ", released on 21 October 2026, draws on over 5,000 surveys and 90 interviews with AI users. Compared with workers, executives were:"
        ]
      ],
      "bullets": [
        "2.5 times as likely to trust AI-generated output.",
        "Around twice as likely to favour AI over their own judgement.",
        "More than twice as likely to favour AI over a knowledgeable colleague."
      ]
    },
    {
      "heading": "What earns your confidence?",
      "paragraphs": [
        "The finding about our own judgement deserves attention. AI can help us question a familiar assumption or work through something beyond our experience. Sometimes its answer will be better than the one we would have produced alone. Learning when to rely on it is part of using it well.",
        "A fluent explanation can also make an unfamiliar subject feel settled. If you cannot assess the answer yourself, its confident tone may carry more weight than it deserves. Ask what you can check: the source behind a claim, the calculation behind a figure or the result of trying the proposal on a small scale. Asking the same AI whether it is confident gives you another answer to assess.",
        "The executive–worker gap gives teams a reason to compare those checks. A leader might value a strategic summary while the people handling individual cases notice missing details. A worker might also dismiss a useful proposal because it changes a familiar routine. Bring both views back to the work: what has this AI process actually done well, and where has it needed correction?"
      ]
    },
    {
      "heading": "A convincing account review still needs testing",
      "paragraphs": [
        "As a hypothetical example, imagine a director using an approved AI tool to review customer profitability. It compares revenue with support costs and recommends higher fees for several accounts. The analysis is clear and consistent. The director is tempted to accept its recommendation across the group, even though she would previously have reviewed each renewal separately.",
        "Before changing the fees, she asks an account manager to investigate a few cases. One customer’s high support costs followed a failed billing-system change. The account manager checks the history with the service team and speaks to the customer about what would make renewal worthwhile. She obtains a feasible repair estimate, then uses AI to compare repair-and-renewal with a higher fee.",
        [
          "For ",
          {
            "text": "Relationship Workers",
            "href": "/profiles/relationship-workers/"
          },
          ", the contribution includes understanding the customer’s needs, negotiating a sustainable commitment and following it through. The account manager can use AI to prepare those conversations and assess options. She still needs to establish what the customer will accept and what colleagues can deliver."
        ],
        "The director now has a better basis for deciding how far to rely on the original recommendation. Some fee increases may be justified; the billing problem needs a different response. Her own instinct to retain an account also needs testing against the costs. The team agrees the commitments and reviews support demand, margin and customer feedback after a month."
      ]
    },
    {
      "heading": "Match your reliance to the task",
      "paragraphs": [
        "Trust can grow as you see reliable results on a particular task. Keep the check proportionate to what happens if the answer is wrong."
      ],
      "bullets": [
        "For an editable first draft, use AI within your workplace’s rules and assess whether the result serves its purpose. A useful email draft is evidence about that drafting task; a pricing recommendation needs its own assessment.",
        "For factual or numerical work, check the important claims against original sources or an independent calculation. If you lack the knowledge to assess a consequential answer, involve someone who can or test it before relying on it.",
        "For decisions affecting customers, budgets or colleagues, establish the objective and assumptions before acting. Where possible, start with a limited, reversible step, name the decision owner and agree when to review the result. Include the workload created for people who must carry it out."
      ]
    },
    {
      "heading": "Let leaders and workers learn from the same results",
      "paragraphs": [
        "Managers can make this practical by reviewing one recent AI-assisted task with the people doing the work. Compare the original output, the corrections and what happened after it was used. Include an occasion when AI improved the team’s initial judgement, if you have one. Give people room to explain both confidence and hesitation.",
        "Use that review to agree one change: a better source of information, a check before a customer commitment or a task the tool can now handle with less supervision. Try it over the next month and look for fewer corrections, useful results and a manageable workload. Increase reliance where the evidence supports it; revisit the process where it keeps letting people down.",
        [
          "The ",
          {
            "text": "human skills that support good AI use",
            "href": "/blog/which-human-skills-become-more-valuable/"
          },
          " include framing the question, assessing evidence and working with other people. Those skills help executives and workers explain why they trust an answer, recognise when that trust was misplaced and make better use of the next one."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "Charter, AI Pulse: Fall 2026 research summary",
      "url": "https://www.charterworks.com/research/ai-pulse/",
      "date": "21 October 2026"
    }
  ],
  "related": [
    "which-human-skills-become-more-valuable",
    "when-ai-makes-work-more-complex",
    "ai-agent-workplace-context"
  ]
},

{
  "slug": "anthropic-junior-hiring-ai-entry-level-work",
  "title": "Anthropic’s Junior Hiring Shift: What Happens to the First Job?",
  "description": "As AI reduces demand for beginner tasks, how can less experienced workers respond—and when does hiring and developing junior staff still make business sense?",
  "category": "AI Job News and Current Affairs",
  "type": "News reflection",
  "date": "2026-10-21",
  "readTime": "5 min read",
  "profiles": [
    "digital-builders"
  ],
  "heroImage": {
    "src": "/job-risk-reflection.webp",
    "alt": "A professional holding a notebook and considering two paths",
    "width": 1594,
    "height": 987
  },
  "intro": "If AI can do beginner tasks faster and more cheaply, a business has a reason to hire fewer beginners. Anthropic’s latest employment report brings that pressure into focus. Less experienced people need ways to respond before they have a first role. Employers need to decide whether developing junior staff can produce a better return than relying on AI and experienced people alone.",
  "sections": [
    {
      "callout": true,
      "heading": "What to look for in your own work",
      "paragraphs": [
        [
          "If vacancies expect experience you haven’t had the chance to gain yet, look for a small project that gives you something to show and explain. ",
          {
            "text": "Choose a project that builds a skill the role needs",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          "."
        ]
      ]
    },
    {
      "heading": "What Anthropic reported on 16 October",
      "paragraphs": [
        [
          "In ",
          {
            "text": "How employment is changing at Anthropic",
            "href": "https://www.anthropic.com/research/employment-at-anthropic"
          },
          ", published on 16 October 2026, the company reports that juniors’ share of its technical hires fell from 27% to 9%. Anthropic also says it tripled in size over the preceding year, with technical hiring continuing to grow in absolute terms."
        ],
        "A falling junior share describes the mix of hiring; the number of junior hires also depends on total recruitment. The report draws on internal records and 17 employee interviews at this rapidly growing AI company. It also describes human attention becoming a constraint as agents produce more work.",
        "My reading is that we need to examine entry routes alongside redundancies. When beginner tasks become cheaper to automate, business growth may create fewer opportunities to gain the experience employers want. That leaves decisions for both people trying to enter work and the organisations deciding whom to hire."
      ]
    },
    {
      "heading": "For less experienced people: build evidence before the first role",
      "paragraphs": [
        "Start by checking how demand is changing in the work you want to enter. Read current vacancies and speak to people doing the hiring where you can. Look beyond the junior label: which results do employers still need, what experience do they ask for, and where could your existing knowledge help? A familiar industry or customer problem may give you a more useful starting point than learning another general AI tool.",
        [
          "Use that evidence in your ",
          {
            "text": "AI-Era SWOT",
            "href": "/framework/#personal-swot"
          },
          ". Fewer traditional junior openings may be a threat. Knowledge from a previous job, study or another part of your life may be a strength. The opportunity is to combine that knowledge with AI to solve a small problem you understand."
        ],
        [
          "You can begin through a ",
          {
            "text": "small independent project",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          ". Choose an outcome for someone willing to try it: perhaps making a recurring task easier. Use AI to help build the solution, find out what the person actually needs, and revise it after use. Keep evidence of the result and explain the decisions you made. A generated demonstration on its own gives an employer little reason to choose you over using the same tool."
        ],
        "Set a short-term goal to complete and test one useful outcome within a month, then use it in targeted applications or conversations. Ask for specific feedback on the gap between that evidence and the work an employer needs. If the same experience gap keeps blocking you, consider adjacent paid work where you can build it, including roles outside your original job title.",
        "Fewer openings still mean more competition for each place. Workers can improve what they bring to that competition; employers determine how many entry routes they create."
      ]
    },
    {
      "heading": "For employers: make the investment case explicit",
      "paragraphs": [
        "I would automate a routine task when AI delivers the required result at a lower total cost. The reason to hire a junior must come from what that person can contribute alongside the tool, and what they can become capable of doing as the business develops.",
        "There are two potential returns. In the near term, an AI-assisted junior may take on recurring work that otherwise consumes more expensive colleagues’ time. Over time, they may develop the company knowledge and judgement needed for larger responsibilities. That can reduce dependence on recruiting experienced people whenever the business needs more capacity.",
        "Both returns need scrutiny. Include salary, tools, supervision and corrections in the cost. Count released senior time only where it improves delivery or serves real demand. For the longer-term case, ask which capabilities the business expects to need and how likely it is to retain and develop the person. Compare that with further automation, hiring experienced staff or buying outside support."
      ]
    },
    {
      "heading": "A hiring decision that starts with the work",
      "paragraphs": [
        "Imagine a small software firm deciding whether to stop junior recruitment. In this hypothetical business, AI has made routine coding much faster. Its senior developers still spend substantial time clarifying customers’ requirements, arranging access to their systems and following changes through testing and release. More generated code would leave that work waiting.",
        [
          "The firm considers hiring a junior ",
          {
            "text": "Digital Builder",
            "href": "/profiles/digital-builders/"
          },
          " to take responsibility for a repeatable class of small customer changes, using AI throughout. A senior developer would initially approve the proposed approach and release. The commercial case is that, with training, the junior could handle more of the customer-to-release work and free senior capacity for complex projects the firm already has demand for."
        ],
        "Before committing, the manager examines recent changes: how much work fits that scope, what it costs seniors now, and how much review a beginner would need. If the volume and expected return support a hire, the development plan gradually expands responsibility as the person demonstrates reliable delivery.",
        "The manager then reviews completed customer outcomes, corrections and senior time across the first three months. Supervision may cost more at first. The plan needs a credible path towards less support and greater useful capacity, with time reserved for teaching rather than rushed reviews.",
        "If improved automation can cover the whole workflow more economically, the business case for that particular junior role weakens. The firm should then reassess which future responsibilities still justify developing people, rather than preserve an old role simply because it used to be the entry point."
      ]
    },
    {
      "heading": "Short-term efficiency and future capability belong in the same decision",
      "paragraphs": [
        [
          "The question for employers is what workforce they will need as AI develops, and how they will obtain it. Our article on ",
          {
            "text": "learning when AI writes the answer",
            "href": "/blog/ai-answer-learning-work/"
          },
          " examines the development side. Here, the hiring decision comes first: identify the work and future capability worth investing in, then fund a route into it."
        ],
        "For less experienced people, the corresponding move is to build evidence around those changing needs while keeping alternative routes open. For companies, it is to judge AI adoption and junior development together over a useful business horizon. A saving on this year’s recruitment budget is only part of that calculation."
      ]
    }
  ],
  "sources": [
    {
      "title": "Anthropic, How employment is changing at Anthropic",
      "url": "https://www.anthropic.com/research/employment-at-anthropic",
      "date": "16 October 2026"
    }
  ],
  "related": [
    "ai-answer-learning-work",
    "show-your-value-ai-assisted-developer"
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Added a starting point for readers who need evidence of what they can do."
},

{
  "slug": "ai-job-change-career-progression",
  "title": "AI Has Changed Your Job. Has Your Career Path Kept Up?",
  "description": "New AI responsibilities can change your role before your career path catches up. Ask what the work counts towards, what support you need and when it will be reviewed.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Opinion",
  "date": "2026-10-20",
  "readTime": "5 min read",
  "profiles": [
    "administrative-operators"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues discussing their work beside a whiteboard",
    "width": 1594,
    "height": 986
  },
  "intro": "You used to process the requests. Now AI handles many of them, and colleagues come to you when the process needs changing. Your responsibilities have grown, but your development plan still describes the old job. I think that change deserves a career conversation while the new expectations are taking shape.",
  "sections": [
    {
      "heading": "AI can reshape a job that still exists",
      "paragraphs": [
        [
          "Workday’s ",
          {
            "text": "5 October Global Workforce Report",
            "href": "https://newsroom.workday.com/2026-10-05-Workday-Global-Workforce-Report-AI-Is-Rewriting-Jobs-More-Than-Its-Cutting-Them"
          },
          " says most business leaders surveyed did not expect AI to shrink their workforce. Forty per cent expected it to help them get more from existing employees, while 28% expected it to reduce headcount."
        ],
        "That challenges the assumption that adopting AI automatically means cutting jobs. Many of these leaders envisage people staying while the work changes. For a worker, that opens another career question: if AI takes over parts of my job, what will I become responsible for instead?",
        "I think we should pay more attention to that question. A job can retain its title while the contribution it needs from you shifts. Producing an output may take less time; understanding what is needed, improving the process and taking responsibility for the result may become a larger part of the work.",
        [
          "This is the kind of transition the ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " helps you plan for. Start with the work you actually do, assess where AI creates threats and opportunities, then choose goals and actions that move you towards a useful contribution. That gives you a basis for shaping the changed role with your manager."
        ]
      ]
    },
    {
      "heading": "When handling requests becomes improving the process",
      "paragraphs": [
        "Imagine an office administrator whose employer introduces an AI assistant for travel requests. In this hypothetical workplace, the assistant checks the written policy and prepares routine bookings. The administrator spends less time entering details and more time resolving requests that need a decision.",
        "One request falls outside the normal travel budget. The assistant correctly sends it for approval. The administrator discovers that a sales director has promised the customer an urgent visit, but nobody has agreed whose budget should cover the extra cost. She gets the responsible managers to settle that question. After similar cases recur, she helps them define an approval rule and checks that the assistant routes new requests to the right person.",
        [
          "For this ",
          {
            "text": "Administrative Operator",
            "href": "/profiles/administrative-operators/"
          },
          ", reliable processing now includes improving the rules behind the workflow. Once the rule is agreed, AI can apply it. Her developing contribution is understanding where the process needs a business decision and helping turn that decision into dependable practice."
        ]
      ]
    },
    {
      "heading": "Turn the change into a development goal",
      "paragraphs": [
        [
          "The administrator can use an ",
          {
            "text": "AI-Era SWOT",
            "href": "/framework/#personal-swot"
          },
          " to work out where she stands. Her job title still fits, but the balance of her work is changing. Looking at both the exposed tasks and the emerging responsibilities makes the choice clearer."
        ]
      ],
      "bullets": [
        "Strength: she understands how travel requests work in practice and knows who can resolve an exception.",
        "Weakness: she has limited experience of testing and maintaining approval rules once they become part of an automated process.",
        "Opportunity: she could develop responsibility for improving the travel workflow as AI handles more routine processing.",
        "Threat: demand for manually processing bookings may fall, leaving less need for that part of her existing role."
      ]
    },
    {
      "paragraphs": [
        "Her short-term goal could be to improve one recurring approval problem over the next three months. She could review recent cases with the managers who own the decisions, agree a clearer rule and test the revised routing. At the review, they would check whether requests reach the right person with fewer delays or corrections.",
        "That connects her SWOT to a goal and concrete action. It also identifies what she needs from her employer: access to the decision-makers, time to test the change and feedback from someone who can assess her work. Completing the task would give her evidence for a conversation about taking on wider process responsibility."
      ]
    },
    {
      "heading": "Agree how the role can develop",
      "paragraphs": [
        [
          "The route forward needs to be visible. In ",
          {
            "text": "ISACA’s 19 October research summary",
            "href": "https://www.isaca.org/resources/news-and-trends/newsletters/atisaca/2026/volume-20/isaca-research-shows-tech-professionals-mostly-satisfied-but-retention-risks-persist"
          },
          ", an unclear upward path was the leading career obstacle, cited by 41% of women and 33% of men in its global survey of 1,025 technology professionals."
        ],
        "A short trial may fit within an existing role. If improving the AI-assisted process becomes a continuing responsibility, I think the development plan should recognise that change. The discussion could lead to a revised role, a route towards another position, or a project that builds the experience needed for it. Pay and title belong in the discussion when the responsibility warrants them.",
        "Before your next development conversation, describe one responsibility that has changed because of AI. Explain what you did before, what you do now and who relies on the result. Use your SWOT to identify the contribution you want to develop, and bring a permitted example of how your involvement improved the work.",
        "Ask: “Do you expect this to be a continuing part of my role? If so, what would doing it well count towards in my development?” Agree the support you need, who can assess the change and a date to review it.",
        "Managers can make the answer useful by naming the criteria for the next level or an adjacent role. Give the person a chance to demonstrate those criteria through the actual AI-assisted work. Check which existing duties can be reduced so the development task has room to succeed.",
        "If there is no internal route, compare the responsibilities you have developed with roles elsewhere and identify what you still need to learn. If the task is temporary, agree when it ends and what feedback you will receive.",
        [
          "If you are still building the skills, ",
          {
            "text": "a small AI-assisted project",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          " gives you a starting point. If your work has already shifted, bring a goal and a proposed first action into the conversation. Leave knowing how your employer sees the role developing, and when you will revisit that answer."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "Workday, Global Workforce Report: AI Is Rewriting Jobs More Than It’s Cutting Them",
      "url": "https://newsroom.workday.com/2026-10-05-Workday-Global-Workforce-Report-AI-Is-Rewriting-Jobs-More-Than-Its-Cutting-Them",
      "date": "5 October 2026"
    },
    {
      "title": "ISACA, Tech Professionals Mostly Satisfied, but Retention Risks Persist",
      "url": "https://www.isaca.org/resources/news-and-trends/newsletters/atisaca/2026/volume-20/isaca-research-shows-tech-professionals-mostly-satisfied-but-retention-risks-persist",
      "date": "19 October 2026"
    }
  ],
  "related": [
    "which-ai-skill-learn-next-role",
    "show-your-value-ai-assisted-developer",
    "will-ai-replace-my-job"
  ]
},

{
  "slug": "scaling-ai-agents-at-work",
  "title": "Is Your Workflow Ready for More AI Agents?",
  "description": "Scaling AI agents means coordinating specialised decisions as well as handling more work. Test shared constraints, decision rules and the exceptions people must resolve.",
  "category": "AI and Workplace Change",
  "type": "Coaching",
  "date": "2026-10-19",
  "readTime": "5 min read",
  "profiles": [
    "team-coordinators"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues discussing how their work fits together around a table",
    "width": 1594,
    "height": 986
  },
  "intro": "More orders, more customers or more specialised work can make a single AI agent insufficient. Adding agents increases capacity, but their decisions may now affect one another. Before expanding, examine how those decisions will fit together and which trade-offs the organisation has authorised the system to make.",
  "sections": [
    {
      "heading": "What are people carrying as agent use grows?",
      "paragraphs": [
        [
          "In ",
          {
            "text": "research published on 14 October",
            "href": "https://asana.com/inside-asana/ai-agents-flow-of-work-which-agents-you-use"
          },
          ", Asana reported that 46% of surveyed workers using at least two agents weekly estimated that coordinating them took more than 10% of their working time. That included switching tools, managing outputs and resolving conflicting results. Censuswide conducted the September survey among AI-using office workers and leaders in the UK and US, at companies with more than 50 employees."
        ],
        "Only 23% of the surveyed workers said the agents being introduced addressed the tasks and problems they most needed help with. That raises a question worth taking into your own workplace: which part of the work would another agent actually improve?",
        "Choose one workflow where you already use several agents, or are considering adding them. Name the finished result someone needs. Then identify what is currently stopping that result from arriving sooner or working better. Another drafting agent may offer little help if the difficult part is agreeing which recommendation to act on."
      ]
    },
    {
      "heading": "What becomes harder as agents multiply?",
      "paragraphs": [
        "You might add agents to handle more customers, or introduce specialists because purchasing, scheduling and account management need different expertise. As their work becomes more connected, one agent’s decision can change the options available to several others.",
        "Shared context helps them understand the situation. They also need a way to coordinate action: reserve a scarce resource, revise a plan when another agent uses it, and resolve competing objectives. More agents can generate more proposals for the same limited capacity.",
        "A well-designed system can handle much of this automatically. For your chosen workflow, identify which interactions already have agreed rules and which still require someone to decide. Is the remaining human effort routine coordination that could be automated, or a business trade-off the system has no authority to make?"
      ]
    },
    {
      "heading": "An example: specialist agents sharing limited stock",
      "paragraphs": [
        "As a hypothetical example, imagine a wholesaler that initially uses one agent to help process orders. As volume and customer requirements grow, it adds agents for individual accounts and specialists for stock allocation, purchasing and delivery planning.",
        "All use the same live records. Two account agents propose promising the remaining stock to different customers. The purchasing agent finds cheaper replenishment that would arrive after one customer’s deadline. The delivery agent can meet either urgent request using the last available priority slot. These proposals draw on current information, but they cannot all become commitments.",
        "The workflow needs a way to turn those proposals into one feasible plan. Shared reservations can prevent stock or delivery capacity being allocated twice. A coordinating agent can compare options across the specialists and apply agreed priorities, asking them to revise proposals when resources are committed elsewhere.",
        "The operations manager needs to agree which customers or orders take priority when capacity is short, and how much extra cost the system may authorise. Agents can then apply those rules and bring forward exceptions with feasible options. People would have to keep settling the same conflicts if those decisions were left undefined.",
        [
          "For a ",
          {
            "text": "Team Coordinator",
            "href": "/profiles/team-coordinators/"
          },
          " overseeing this workflow, readiness to expand means testing whether the agents can reach a workable shared plan. More account agents could help serve more customers, but their commitments must remain within the stock, capacity and authority available."
        ]
      ]
    },
    {
      "heading": "What would show that your workflow is ready to expand?",
      "paragraphs": [
        "Return to your chosen workflow. With the person responsible for its outcome, pick one interaction to observe over the next five working days, or through the next complete cycle if the work happens less often. Set the review date before you start.",
        "Watch what happens when several agents compete for the same resource or recommend incompatible actions. Can the system resolve the conflict under agreed rules? Which cases reach a person, and what decision is missing? Include coordination effort alongside the quality and usefulness of the completed result.",
        "For the wholesaler, a trial could replay a busy order period in a test environment. Do the agents produce a feasible allocation without overpromising? How many exceptions need a manager’s decision, and are they new trade-offs or repeated gaps in the rules? Those results help the team assess whether it can handle more accounts."
      ]
    },
    {
      "heading": "Use what you find to make one scaling decision",
      "paragraphs": [
        "Which conclusion fits the evidence from your workflow?"
      ],
      "bullets": [
        "The agents reach useful results and resolve routine conflicts reliably. Consider a limited expansion aimed at a specific unmet need. Agree what improvement you expect, then check whether the additional volume or specialisation delivers it.",
        "People repeatedly settle the same conflicts or reconcile incompatible plans. Identify the missing coordination mechanism, priority or authority. Test that change before increasing the number of agents or the work they handle.",
        "You still cannot see where the effort goes. Keep the scope steady for another observed cycle. Name the missing information and who will collect it, then set a date to decide with the workflow owner."
      ]
    },
    {
      "paragraphs": [
        "Managers should involve the people handling exceptions in the expansion decision. Check whether the system brings them clear options and enough time to judge them. Routine coordination may become automated, while a growing stream of unusual cases still puts pressure on the people authorised to decide.",
        [
          "Reliable access to current information is one part of this. ",
          {
            "text": "Give AI Agents the Context They Need to Do the Work",
            "href": "/blog/ai-agent-workplace-context/"
          },
          " explores that foundation. As agent use expands, also test how their decisions fit together under pressure. Leave the review with a specific decision about what to expand or improve, who will own the change and when you will assess the result."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "Asana, AI agents are in the flow of work. Whether you find value depends on which agents you use.",
      "url": "https://asana.com/inside-asana/ai-agents-flow-of-work-which-agents-you-use",
      "date": "14 October 2026"
    }
  ],
  "related": [
    "ai-agent-workplace-context",
    "when-ai-makes-work-more-complex",
    "where-does-ai-saved-time-go"
  ]
},

{
  "slug": "when-ai-goes-wrong-who-can-pause-it",
  "title": "When AI Goes Wrong at Work, Who Can Pause It?",
  "description": "An AI error needs a clear response. Agree who can pause the workflow, help the people affected and decide when it is ready to restart.",
  "category": "AI Policy, Risk and Workplace Culture",
  "type": "Knowledge / Advice",
  "date": "2026-10-16",
  "readTime": "4 min read",
  "profiles": [
    "relationship-workers"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues discussing a workplace decision beside a blank whiteboard",
    "width": 1594,
    "height": 986
  },
  "intro": "An AI agent has sent a customer a promise your team cannot keep. You report it, but the system is still sending replies while people work out who should act. Before that happens, agree who can pause the affected workflow, how the work will continue and who can authorise a restart. Those decisions belong in everyday working arrangements.",
  "sections": [
    {
      "heading": "Bring responsibility close to the work",
      "paragraphs": [
        [
          "In an ",
          {
            "text": "IBM survey announced this week",
            "href": "https://newsroom.ibm.com/2026-10-14-ibm-study-eight-in-ten-emea-enterprises-escalate-ai-incidents-to-board-or-c-suite-as-ai-agents-test-governance"
          },
          ", 80% of the 3,221 executives surveyed said an AI-related incident had reached their board or senior leadership in the past year. Censuswide surveyed leaders at organisations with at least 1,000 employees across eight countries in Europe and the Middle East during September 2026."
        ],
        "Almost all respondents said responsibility for AI risk had been assigned at board level. Their answers about who was responsible for adverse outcomes from AI agents were much more divided. A worker dealing with a live problem needs to know who can act during their shift.",
        [
          "The voluntary ",
          {
            "text": "NIST AI Risk Management Framework Playbook",
            "href": "https://airc.nist.gov/airmf-resources/playbook/manage/"
          },
          " offers a useful starting point. It calls for understood responsibilities and mechanisms for disengaging AI systems, alongside plans for response, recovery and communication. In a team, that means agreeing what to do when a specific piece of AI-assisted work becomes unreliable."
        ]
      ]
    },
    {
      "heading": "Define the problem that would trigger a pause",
      "paragraphs": [
        [
          "As a hypothetical example, imagine an AI booking agent sending appointment confirmations before the bookings are complete. A ",
          {
            "text": "Relationship Worker",
            "href": "/profiles/relationship-workers/"
          },
          " in the service team spots the mismatch and contacts the duty manager. The manager can pause automated confirmations while the team checks the affected bookings and handles enquiries."
        ],
        "The trigger is specific: a confirmation sent without a matching booking. A spelling correction in an unsent draft could be handled by its reviewer. An incorrect commitment already sent to a customer needs a response that reaches beyond editing the text.",
        "For your own workflow, name one failure that would justify intervention. Agree who can pause the affected part, who covers their absence and how to reach them. Check that the person has both the authority and the practical means to act."
      ]
    },
    {
      "heading": "Keep helping the people affected",
      "paragraphs": [
        "A pause needs a workable fallback. In the booking example, someone must take responsibility for incoming enquiries and for contacting customers who received incorrect confirmations. Make those responsibilities clear alongside the decision to stop the automated replies.",
        "For any workflow, ask what will happen to work already in progress and who will help the people affected. The person who spots the error may be able to report it without having the access or authority to resolve it. Give them a clear route to someone who can.",
        "Managers also need to check whether the fallback is manageable. If it creates rushed replies or a growing backlog, adjust capacity or the service promise while the problem is being resolved."
      ]
    },
    {
      "heading": "Agree what has to happen before restarting",
      "paragraphs": [
        "Name the person who can authorise a restart and agree what evidence they need. In the booking example, the team would need to see that confirmations now match completed bookings. They would also need a way to catch another mismatch after restarting.",
        "Check the revised workflow under the conditions that caused the problem, including relevant exceptions. A changed prompt or a supplier saying the issue is fixed gives you something to test. The restart decision should depend on the result.",
        "A limited restart with an early review may be appropriate. Agree who will monitor it, when they will review the results and what would trigger another pause. That keeps responsibility clear as the workflow returns to use."
      ]
    },
    {
      "heading": "Walk through one failure before it happens",
      "paragraphs": [
        "Choose one AI workflow your team already uses. Take a plausible failure into a short discussion with its owner and someone who handles the work. Agree the following in the procedure people actually consult."
      ],
      "bullets": [
        "Trigger and authority: what would justify a pause, who can apply it and who covers their absence?",
        "Continuity and recovery: how will work continue, who will identify affected people and who can approve a remedy?",
        "Restart and review: what evidence is needed, who decides and when will the team check the result?"
      ]
    },
    {
      "paragraphs": [
        "Try the procedure with a fictional case, without changing a live system. Ask each participant to explain their first action. If the response stalls at “ask IT” or “tell the manager”, identify the actual contact and the decision they can make. Rehearse the revised route and check whether people can reach the fallback without leaving work unattended.",
        [
          "If you are still deciding whether a tool is suitable for the task, start with ",
          {
            "text": "Can You Use That AI Tool at Work?",
            "href": "/blog/can-you-use-ai-tool-at-work/"
          },
          ". For a workflow already in use, the next useful step is to make the pause and recovery route clear enough that the person who spots a problem can set it in motion."
        ]
      ]
    },
    {
      "callout": true,
      "heading": "Agree who does what when AI gets it wrong",
      "bullets": [
        "Name who can pause the affected workflow and how the work will continue.",
        "Choose who reviews corrections across cases for a recurring error.",
        "Agree who can change the workflow and how they’ll test the fix."
      ],
      "paragraphs": [
        [
          {
            "text": "See how to spot the same error across several cases",
            "href": "/blog/when-workplace-ai-starts-getting-things-wrong/"
          },
          "."
        ]
      ]
    }
  ],
  "related": [
    "can-you-use-ai-tool-at-work",
    "how-employers-should-talk-about-ai",
    "staff-challenge-ai-decisions-work"
  ],
  "sources": [
    {
      "title": "IBM, Eight in Ten EMEA Enterprises Escalate AI Incidents to Board or C-Suite as AI Agents Test Governance",
      "url": "https://newsroom.ibm.com/2026-10-14-ibm-study-eight-in-ten-emea-enterprises-escalate-ai-incidents-to-board-or-c-suite-as-ai-agents-test-governance",
      "date": "15 October 2026 announcement; page dated 14 October"
    },
    {
      "title": "NIST, AI Risk Management Framework Playbook — Manage 2.4 and Manage 4",
      "url": "https://airc.nist.gov/airmf-resources/playbook/manage/",
      "date": "accessed 16 October 2026"
    }
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Added a short checklist and linked to its companion guide."
},

{
  "slug": "ai-answer-learning-work",
  "title": "AI Can Write the Answer. Who Is Learning the Work?",
  "description": "When AI produces a polished first answer, how do people build judgement? A practical case for leaders to make reasoning and learning visible at work.",
  "category": "Human Value, Skills and Leadership",
  "type": "Opinion",
  "date": "2026-10-15",
  "readTime": "5 min read",
  "intro": "I think leaders should judge AI-assisted development by what people can explain and decide, alongside what they deliver. A new colleague can produce a polished recommendation while still being unsure which facts would change it. If we accept the document and move straight to the next task, we may miss the chance to develop their judgement.",
  "profiles": [
    "professional-advisors"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues discussing a document around a table, with a laptop and notes in front of them",
    "width": 1594,
    "height": 986
  },
  "sections": [
    {
      "heading": "A finished answer can hide an unfinished understanding",
      "paragraphs": [
        "AI can give someone a useful structure, compare options and explain unfamiliar material. That is valuable when they are learning a role. The difficulty comes when the finished output makes it hard to see which parts they understand and which parts they have accepted on trust.",
        [
          "The Conference Board’s ",
          {
            "text": "12 October report on leadership in an AI-enabled workplace",
            "href": "https://www.conference-board.org/publications/leadership-disrupted-preparing-for-an-AI-enabled-workplace"
          },
          " draws on international survey findings and interviews with organisational leaders. Its public summary calls for work-based development and deliberate points where people assess AI-assisted work. I would use those moments to develop the person doing the work as well as review the result."
        ],
        [
          "This question starts early in a career. The World Economic Forum’s ",
          {
            "text": "June 2026 report with PwC",
            "href": "https://www.weforum.org/publications/artificial-intelligence-and-the-future-of-entry-level-work-a-framework-for-safeguarding-and-reinventing-early-career-pathways/"
          },
          " puts job design and talent pipelines among its priorities for entry-level work. If AI changes the tasks newcomers do, leaders need to consider how those people will gain experience."
        ],
        "Simply keeping every old drafting task would be a poor answer. I would keep the responsibility to investigate, recommend and learn from the consequences, while using AI to support the work."
      ]
    },
    {
      "heading": "Let the learner investigate the assumption",
      "paragraphs": [
        "As a hypothetical example, imagine Maya, a junior business consultant helping a client choose a supplier for a seasonal product launch. Using an approved AI tool and supplier information cleared for that use, she prepares a comparison. The draft recommends the cheaper supplier, whose quoted delivery time fits the launch date.",
        "Her senior colleague asks: “What would have to be true for you to recommend the other supplier?” Maya points to cost and delivery time, but cannot yet explain how much uncertainty the client could accept. Instead of rewriting the recommendation, her colleague asks her to find out.",
        "Maya speaks to the client’s operations lead and checks the offers with the suppliers. The launch date is fixed because the client has already booked a promotion. The cheaper supplier has quoted a normal lead time without reserving production capacity; the other offer includes a reserved slot. The client agrees that securing the date justifies the higher price.",
        "Maya adds that context to the AI-assisted comparison and tests how the recommendation changes. She then explains the trade-off to her senior colleague, who reviews the advice before it goes to the client. The revised recommendation makes the capacity commitment explicit, and the client confirms the booking with the chosen supplier.",
        [
          "This is ",
          {
            "text": "Professional Advisor",
            "href": "/profiles/professional-advisors/"
          },
          " work: understanding a client’s circumstances, weighing consequences and helping them act. Maya learns why the apparently cheaper answer was incomplete. AI could also compare the capacity commitments once supplied with that information. Her development comes from finding the missing context and taking part in the decision."
        ],
        "If the senior colleague had silently corrected the draft, the client might have received the same advice. Maya would have had much less opportunity to learn how to reach it."
      ]
    },
    {
      "heading": "Check what carries into the next piece of work",
      "paragraphs": [
        "Explaining a correction immediately afterwards is a start. I would also look for what the person notices in a new situation.",
        "On Maya’s next supplier comparison, the client has a flexible launch date and a tight budget. Repeating “choose the reserved slot” would miss the point. A useful sign of progress is that she checks the client’s priorities, investigates the relevant uncertainty and explains when paying more is worthwhile. She can still use AI throughout that work.",
        "For someone learning a role, a practical request is: “On the next task, could we review my recommendation and the assumption most likely to change it?” Bring your own view to that conversation. Use AI to explore alternatives, then explain which evidence led you to your choice."
      ]
    },
    {
      "heading": "Allow time to improve the workflow",
      "paragraphs": [
        "Even when AI produces a draft faster, leaders should not immediately turn the time saved into higher output targets. This is especially important early in adoption, while people are learning how to use the tool and judge its results.",
        "People need time to review and correct AI output, understand where it helps, and improve the flow of work around it. For Maya, investigating the missing context and discussing why the recommendation changed are part of making AI useful and developing her judgement.",
        [
          "The earlier article on ",
          {
            "text": "time to practise with AI at work",
            "href": "/blog/ai-training-time-practise-work/"
          },
          " explores how to make room for learning. As the workflow improves, leaders can make a better judgement about what extra output is realistic."
        ]
      ]
    },
    {
      "heading": "Use AI to strengthen the learning",
      "paragraphs": [
        "AI itself can explain a recommendation, challenge an assumption or act as a tutor. I would encourage that. A learner could ask it to propose a different conclusion and identify the evidence that would support it.",
        "The useful check comes when the facts change. Can the person recognise the change, investigate it and adapt the advice? If AI-supported learning produces that ability with less senior review, I would reduce the review time. A fluent explanation of the original answer alone would leave me wanting to see the next case.",
        [
          "If you are reviewing your own development, the ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " can help turn a specific gap into a goal and action. “I need to learn AI” is broad. “I need to investigate the assumptions behind an AI-assisted recommendation and defend my choice” gives you something to practise in your next piece of work."
        ],
        "For the next AI-assisted assignment you give or receive, agree what the learner should be able to explain or decide afterwards. Then return to it when the next case arrives. The finished document is useful; growing the person’s ability to handle the work is worth planning for too."
      ]
    }
  ],
  "related": [
    "ai-training-time-practise-work",
    "which-human-skills-become-more-valuable",
    "ai-professional-advice-client-value"
  ],
  "sources": [
    {
      "title": "The Conference Board, Leadership Disrupted: Preparing for an AI-Enabled Workplace — public summary",
      "url": "https://www.conference-board.org/publications/leadership-disrupted-preparing-for-an-AI-enabled-workplace",
      "date": "12 October 2026"
    },
    {
      "title": "World Economic Forum and PwC, Artificial Intelligence and the Future of Entry-Level Work",
      "url": "https://www.weforum.org/publications/artificial-intelligence-and-the-future-of-entry-level-work-a-framework-for-safeguarding-and-reinventing-early-career-pathways/",
      "date": "22 June 2026"
    }
  ]
},

{
  "slug": "hubspot-job-cuts-ai-strategy-work",
  "title": "HubSpot’s Job Cuts: When a New Strategy Removes Your Role",
  "description": "An AI business strategy can make a role redundant. A fictional HubSpot example shows how to assess the risk early and use ADAPTOR to plan your next move.",
  "category": "AI Job News and Current Affairs",
  "type": "News reflection",
  "date": "2026-10-14",
  "readTime": "6 min read",
  "profiles": [
    "team-coordinators"
  ],
  "heroImage": {
    "src": "/microsoft-workforce-news.webp",
    "alt": "Two colleagues discussing a piece of work across a table, with a blank page between them",
    "width": 1594,
    "height": 987
  },
  "intro": [
    "On 6 October 2026, HubSpot ",
    {
      "text": "announced plans to cut about 7% of its workforce",
      "href": "https://www.hubspot.com/company-news/company-update"
    },
    ", affecting nearly 660 people. It connects the change to a strategy built around delivering customer outcomes with AI. I think the important question for workers is whether their role still has a place in the business being built. A strategy can remove the need for a whole function, even when AI has not taken over every task within it."
  ],
  "sections": [
    {
      "callout": true,
      "heading": "What to look for in your own work",
      "paragraphs": [
        [
          "When an employer changes strategy, check which results the business will still pay people to deliver. ",
          {
            "text": "Assess what that could mean for demand for your work",
            "href": "/blog/will-ai-replace-my-job/"
          },
          "."
        ]
      ]
    },
    {
      "heading": "What HubSpot announced",
      "paragraphs": [
        "In her message to staff, chief executive Yamini Rangan described a shift from providing software that helps customers grow to delivering outcomes for them with AI. The company plans to organise product teams around customer outcomes, reduce management layers and give teams clearer ownership.",
        "Rangan said the cuts were not driven by AI-related efficiency gains. Her stated reason was to align the organisation with its strategy. That distinction changes how I read the announcement: the company is describing a redesign of the business and its roles.",
        [
          "HubSpot’s ",
          {
            "text": "SEC filing",
            "href": "https://www.sec.gov/Archives/edgar/data/1404655/000119312526414965/d183135d8k.htm"
          },
          " records that the board authorised the plan on 1 October. It expects the role eliminations to be substantially complete by the end of the first quarter of 2027, subject to local law and consultation requirements. The announcement describes a process still being carried out."
        ]
      ]
    },
    {
      "heading": "My reading: a role can lose its purpose in the new business",
      "paragraphs": [
        "Much of the discussion about AI and jobs starts with a task: can AI write this report, answer this query or build this feature? A change in business strategy can reach further. The company may stop providing a service, reorganise how it delivers work or remove a layer that existed to connect separate departments.",
        "In those circumstances, becoming faster at the old tasks may do little to protect the role. The employer has changed the work it wants to organise and pay for. That is why I would pay attention to company strategy alongside learning how to use AI.",
        "The response depends on timing. Before a restructure, you may have room to investigate where your work is heading and prepare alternatives. Once the business has decided to close your function, the priority may be finding your next role."
      ]
    },
    {
      "heading": "An imaginary role inside HubSpot",
      "paragraphs": [
        "For a fictional example inside HubSpot, imagine Sam, a cross-Hub coordination manager. His post exists to manage handoffs between separately owned product Hubs. He negotiates release priorities, gets decisions from different managers and keeps changes moving across those boundaries.",
        "Now imagine that the new organisation brings the relevant work into one team responsible for a customer outcome. That team owns its decisions and delivery. The separate coordination function closes, and Sam’s post is removed from the structure.",
        "Sam might have performed well. His role disappears because the organisational arrangement that required it has gone. Retraining him to carry out the same handoffs more efficiently would leave that problem unchanged."
      ]
    },
    {
      "heading": "Before the announcement: assess where your role fits",
      "paragraphs": [
        "Earlier in this imagined sequence, Sam notices that leaders increasingly discuss AI-delivered outcomes and teams with responsibility for the whole customer journey. He asks what those plans would mean for a post built around coordinating separate Hubs. He also looks at which responsibilities are already moving into the teams.",
        [
          "The ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " gives him a way to work through that question. His primary Work Profile is ",
          {
            "text": "Team Coordinator",
            "href": "/profiles/team-coordinators/"
          },
          ": the valuable part of his work is resolving priorities and delivery conflicts. He then builds a personal AI-Era SWOT:"
        ]
      ],
      "bullets": [
        "Strength: He can bring people with competing priorities to a workable delivery decision. He has examples of commitments kept and delays avoided.",
        "Weakness: His current role depends heavily on the company’s existing product boundaries. He has limited experience owning delivery within a single team.",
        "Threat: Teams that own the whole customer outcome could absorb the decisions and handoffs his separate function exists to manage.",
        "Opportunity: His coordination experience could be useful in delivery roles elsewhere, provided he can demonstrate the responsibilities those employers need."
      ]
    },
    {
      "heading": "Turn that assessment into options while you have time",
      "paragraphs": [
        "Sam sets a short-term goal: within a month, identify two realistic routes into delivery work beyond his current coordination function. He compares a few current vacancies with his experience and notes the responsibilities he has yet to demonstrate.",
        "He prepares two examples of resolving a difficult delivery conflict, using information he is entitled to share. He speaks to people doing the work he is considering. If a suitable opportunity exists in his company, he explores it; he also looks externally. These actions help him test where his experience meets demand before he needs an immediate move.",
        "His longer-term goal might be to own delivery within a product team. That would require practice in the gaps he identified, such as setting priorities and following a result through. The sequence is Profile → Personal SWOT → Goals → Action. The strategy gives him a reason to start that work now."
      ]
    },
    {
      "heading": "After the announcement: focus on the next role",
      "paragraphs": [
        "In this fictional case, Sam is then told that his coordination function is closing and his role is being eliminated. He checks the scope, timetable and transition support available. With the closure confirmed, he turns his effort towards moving on quickly.",
        "His earlier preparation now has a practical use. He updates his CV around the delivery problems he has helped resolve and begins applying to suitable openings. He checks internal alternatives if they are available, while pursuing external ones in parallel. He uses career-transition support to review his target roles and applications.",
        "He also updates his SWOT: the threat he was watching has become an immediate change in his circumstances. His short-term goal is now securing suitable paid work. That may mean an adjacent role he can do well today while he develops towards broader delivery responsibility.",
        "For Sam, another course on AI prompting would not restore the closed function. His AI learning needs to serve the work he is moving towards. He might practise using an approved tool to analyse delivery dependencies, then show how he checks the result and uses it to support a decision.",
        "ADAPTOR cannot protect Sam’s original role when the business no longer needs that function. By starting earlier, he has explored his options and prepared evidence of what he can offer. He faces the transition with more confidence and a clearer next step."
      ]
    },
    {
      "heading": "Check the strategy before deciding your next action",
      "paragraphs": [
        "Look at where your employer or clients are investing, which services they are changing and how they want work delivered. Ask whether your function still has a purpose in that direction. Then choose an action that fits what you know: investigate an uncertain change, build alternatives while time allows or begin a transition when your role is being removed.",
        "Managers can help by explaining which functions are expected to continue, change or close, and when staff will know more. Where roles are going, give people clear information about available options and practical support for their next move. A general invitation to “learn AI” leaves the central employment question unanswered.",
        [
          "If you need help examining the evidence in your own situation, ",
          {
            "text": "Will AI Replace My Job?",
            "href": "/blog/will-ai-replace-my-job/"
          },
          " offers a starting point. Use what you learn to decide where to put your effort. The plan you need before an announcement may be very different from the one you need afterwards."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "HubSpot, A message from our CEO: Important HubSpot team and business changes",
      "url": "https://www.hubspot.com/company-news/company-update",
      "date": "6 October 2026"
    },
    {
      "title": "HubSpot, Form 8-K: restructuring plan and employee update",
      "url": "https://www.sec.gov/Archives/edgar/data/1404655/000119312526414965/d183135d8k.htm",
      "date": "Filed 6 October 2026; board approval 1 October 2026"
    }
  ],
  "related": [
    "microsoft-2026-job-cuts-ai-question",
    "will-ai-replace-my-job"
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Added the lasting lesson for readers assessing changes to their own work."
},

{
  "slug": "which-ai-skill-learn-next-role",
  "title": "Which AI Skill Should You Learn for Your Work or Next Role?",
  "description": "Choose an AI skill from the work you want to do, identify a capability gap and practise through a small project with a clear result to check.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Coaching",
  "date": "2026-10-13",
  "readTime": "6 min read",
  "profiles": [
    "output-creators"
  ],
  "heroImage": {
    "src": "/job-risk-reflection.webp",
    "alt": "A professional holding a notebook and considering two paths",
    "width": 1594,
    "height": 987
  },
  "intro": "A job advert asks for “AI skills”, but gives you little detail about what that means. Start with a result you want to produce in that role. Work out which capability would help you deliver it, then try a small project that lets you practise and check your progress.",
  "sections": [
    {
      "heading": "AI skills build on the work you want to do",
      "paragraphs": [
        [
          "Revelio Labs’ ",
          {
            "text": "September US labour-market tracker",
            "href": "https://www.reveliolabs.com/ai-labor-market-tracker/us/september-2026"
          },
          ", released on 1 October 2026, groups around 80 skills under its AI-skilled classification. These range from using ChatGPT to working with machine learning frameworks and infrastructure. Those capabilities involve different learning paths."
        ],
        [
          "CompTIA’s ",
          {
            "text": "2 October analysis of US job postings",
            "href": "https://www.prnewswire.com/news-releases/employer-demand-for-tech-talent-reaches-three-year-high-comptia-analysis-finds-302897245.html"
          },
          " counted 349,821 active postings requiring AI-related skills in September, and also reported on a job-title category for dedicated AI and machine learning occupations. An AI requirement sits within a role’s wider responsibilities. AI-assisted graphic design still calls for design ability; AI-assisted software development still calls for programming and system understanding."
        ],
        "Look first at the kind of work you want to do. Then consider how AI could help you produce a useful result in that field."
      ]
    },
    {
      "heading": "Choose a capability before choosing a course",
      "paragraphs": [
        "Use one responsibility from your current work or a role you want to move into. Then make four choices."
      ],
      "bullets": [
        "Name a useful result. A content role might need a clear event page; an analyst role might need an evidence-based recommendation.",
        "Identify the gap. Do you need to brief an AI tool more clearly, check its output, improve the underlying work or learn a feature you have not used?",
        "Check your starting point. Look at something you have already made or tried. Which part can you do well, and where do you still need help?",
        "Choose a small practice task and a way to judge it. Decide what a usable result would look like and who or what could help you check it."
      ]
    },
    {
      "paragraphs": [
        "For any project, learn the tool’s relevant limits and the rules for information you may share. Use an approved tool for workplace material, and keep a way to check important facts and decisions.",
        [
          "If you cannot yet name the work that is changing, the ",
          {
            "text": "20-minute task audit",
            "href": "/blog/how-ai-is-changing-everyday-work/"
          },
          " gives you a place to start. Then return to the capability you want to practise."
        ]
      ]
    },
    {
      "heading": "Choose something useful to make",
      "paragraphs": [
        "Job descriptions can give you a direction even when they say little about AI. A content role might involve product pages and campaign materials. An analyst role might involve comparing options and explaining a recommendation. Use those ordinary responsibilities to choose a project you can do yourself.",
        "A side hustle gives you a reason to finish: you need a product listing, a customer FAQ or a way to keep track of orders. A personal problem works too. You might compare holiday options within a budget or build a small tool that organises information you keep losing.",
        "Choose a project close enough to the work you want to practise. Comparing holidays can help you learn to organise evidence and check an AI-assisted recommendation. If your aim is to develop AI-assisted design skills, a poster for an event you are organising would be a better starting point.",
        "Name the finished thing before choosing the tool. Keep the first version small enough to complete over a weekend. For an event, that might be one page explaining the offer and how to book."
      ]
    },
    {
      "table": {
        "caption": "Choose a project that lets you check your work",
        "columns": [
          "Work Profile",
          "Skill to practise",
          "Small project and check"
        ],
        "rows": [
          [
            [
              {
                "text": "Analysts",
                "href": "/profiles/analysts/"
              }
            ],
            "Check AI analysis against source records.",
            "Group customer feedback and verify a sample against the original comments."
          ],
          [
            [
              {
                "text": "Output Creators",
                "href": "/profiles/output-creators/"
              }
            ],
            "Brief AI and edit a draft for a specific audience.",
            "Make an event page and FAQ. Ask a reader to find the booking details and explain what they expect."
          ],
          [
            [
              {
                "text": "Relationship Workers",
                "href": "/profiles/relationship-workers/"
              }
            ],
            "Review an AI-assisted account summary before acting on it.",
            "Use a permitted practice case and check the draft against the customer’s actual priorities and commitments."
          ]
        ]
      }
    },
    {
      "heading": "A side project makes the skill concrete",
      "paragraphs": [
        "As a hypothetical example, imagine a marketing assistant who wants to move into a content role. She also runs occasional weekend drawing workshops. For her next workshop, she decides to make an event page, a short FAQ and two social posts using AI assistance.",
        "She has written event notices before, but finds AI drafts hard to steer towards the offer she wants to make. Her first learning goal is to give a clear brief and judge whether the page answers the questions a prospective participant would ask.",
        "She gathers the facts she already controls: who the workshop is for, what participants will try, the materials provided and the booking details. She gives an AI tool that brief and asks for two ways to present the event. One draft leads with the picture people will take home; the other emphasises the techniques they can try. Her workshop is about experimenting, and people arrive with different levels of experience. She chooses the second approach and asks the tool to develop it into a complete page.",
        "She edits the page into her own voice and checks the dates, price and booking link. She then uses the finished page to generate the FAQ and posts, checking that they describe the same offer. If someone asks whether beginners are welcome, she can use that question to improve the page.",
        [
          "For an ",
          {
            "text": "Output Creator",
            "href": "/profiles/output-creators/"
          },
          ", this project develops several connected skills: briefing AI, choosing between drafts, editing for an audience and keeping related materials consistent. She finishes with content she can use for her own event. She can also see which part took the most effort and decide what to practise next."
        ]
      ]
    },
    {
      "heading": "Let the difficult part guide your learning",
      "paragraphs": [
        "As you work, notice where you get stuck. That gives you a more specific reason to choose a tutorial, a short course or another practice task."
      ],
      "bullets": [
        "If the tool is unfamiliar, learn the feature you need for the next step. Follow a short tutorial and try it on your own project while it is fresh.",
        "If the outputs are fluent but unhelpful, revisit the brief. Explain who will use the result, what they need to decide and which facts matter. Compare the next version with the first.",
        "If you struggle to judge the result, practise the underlying craft. For a poster, compare layout and readability with good examples. For an analysis, check the sources and work through the recommendation yourself.",
        "If the project is becoming too large, finish one useful part. A clear product listing or a working order tracker gives you something to build on. If the AI tool keeps creating more work than it saves, try a simpler approach to that part."
      ]
    },
    {
      "heading": "Review your work and show what you can do",
      "paragraphs": [
        "Review the output, identify what needs improving and try again. Use each attempt to become more proficient with the tools and better at judging the result.",
        "A side project can also provide concrete evidence for your CV and interviews. Describe what you made and how you used AI. In an interview, show the finished work and explain your choices and checks. The workshop page, FAQ and posts give the marketing assistant something specific to discuss beyond saying she has “AI skills”.",
        "Managers can offer a similar opportunity at work by giving people a small, useful task and room to improve it. A worker preparing for a move can start with a project outside work, using information and materials they are free to use.",
        [
          "Pick something you have been meaning to make or fix, and set a feasible date for a first version. If you are working through the ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          ", make that your next action. The experience will give you a concrete basis for deciding which AI skill to develop next."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "Revelio Labs, AI Labor Market Tracker: September 2026 (US)",
      "url": "https://www.reveliolabs.com/ai-labor-market-tracker/us/september-2026",
      "date": "1 October 2026"
    },
    {
      "title": "CompTIA, Employer demand for tech talent reaches three-year high",
      "url": "https://www.prnewswire.com/news-releases/employer-demand-for-tech-talent-reaches-three-year-high-comptia-analysis-finds-302897245.html",
      "date": "2 October 2026"
    }
  ],
  "related": [
    "ai-training-time-practise-work",
    "show-your-value-ai-assisted-developer"
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Added example practice projects and ways to check the results."
},

{
  "slug": "ai-agent-workplace-context",
  "title": "Give AI Agents the Context They Need to Do the Work",
  "description": "AI agents can perform better with relevant, current information. See how to improve a recurring workflow and test whether the agent picks up later changes.",
  "category": "AI and Workplace Change",
  "type": "Knowledge / Advice",
  "date": "2026-10-12",
  "readTime": "5 min read",
  "profiles": [
    "administrative-operators"
  ],
  "heroImage": {
    "src": "/everyday-work-audit.webp",
    "alt": "A professional mapping a work process on paper beside a laptop",
    "width": 1594,
    "height": 986
  },
  "intro": "An AI agent needs a useful picture of the work to produce a useful result. That means relevant information at the start and a way to retrieve later changes. Before delegating a recurring task, decide which sources it should use and how it will keep its context current.",
  "sections": [
    {
      "heading": "Make the relevant information easy to find",
      "paragraphs": [
        [
          "An AI agent can work through several steps using connected tools. But access to a large workspace still leaves it with the job of finding the information that matters. A recent ",
          {
            "text": "WorkWorlds preprint",
            "href": "https://arxiv.org/html/2609.23806v2"
          },
          ", revised on 23 September 2026, explored that difference."
        ],
        "Researchers tested agents on eight assignments in a simulated pharmaceutical company. Across 192 matched evaluations, selecting relevant files for the agents improved both their access to evidence and their performance compared with asking them to search the full workspace visible to an employee. Much of the difference arose before they reached enough evidence to do the task.",
        "For a recurring workplace task, a useful starting point is to identify the sources it depends on. Include the requirements and decisions behind the task, as well as the document that triggered it. Then consider where those facts may change between runs."
      ]
    },
    {
      "heading": "Start small and keep access focused",
      "paragraphs": [
        [
          "Adding everything can create a different problem. Unrelated records may lead the agent to use information that does not belong in the task. ",
          {
            "text": "Anthropic’s guidance on context",
            "href": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
          },
          " recommends keeping it focused and expanding it in response to what testing reveals. Start with the sources you expect the task to need, observe the output and add information when a specific gap appears."
        ],
        [
          "Keep permissions equally focused. Access to information and permission to act are separate decisions. An agent preparing a reminder may need to read a record, while sending the message or changing a booking requires additional authority. ",
          {
            "text": "OWASP’s guidance on excessive agency",
            "href": "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/"
          },
          " recommends limiting tools and permissions to the task, so an error cannot easily become an action you never intended to authorise."
        ],
        "For an initial trial, allow the agent to read the selected sources and prepare drafts. Check whether it uses relevant information and stays within that task. Add context where it improves the result, and assess any request for wider action permissions separately."
      ]
    },
    {
      "heading": "Improve the context, then repeat the same task",
      "paragraphs": [
        "As a hypothetical example, imagine an operations assistant setting up an approved agent to prepare supplier-visit reminders. Initially, it receives only the meeting notes, which propose a Friday visit. It drafts a Friday reminder. A separate site-readiness record says the visit must wait for a repair to be signed off, so that reminder would be premature.",
        "The assistant improves the workflow by giving the agent approved read access to the current site-readiness record and relevant supplier messages in the shared mailbox, alongside the meeting notes. The instructions tell it to retrieve these sources before each draft, check the visit’s dependencies and show which records support its proposed date. If they conflict, it should flag the issue for a decision. It can prepare drafts, but it has no permission to send messages or change bookings.",
        "Given the same request, the agent now finds the outstanding repair and drafts a message saying that the visit is on hold. The assistant checks this against the site record. The result improves because the agent has the relevant context available when doing the work.",
        "Later, the site lead records the repair sign-off and the supplier confirms a Wednesday visit in the shared mailbox. On the next run, the agent retrieves the updated sources and drafts the Wednesday reminder, with the confirmation linked. This time, the assistant does not have to spot the email and feed the change into the agent manually.",
        [
          "For ",
          {
            "text": "Administrative Operators",
            "href": "/profiles/administrative-operators/"
          },
          ", designing this flow builds on knowing which records people rely on and where decisions are made. That knowledge helps an agent prepare accurate follow-ups repeatedly. The team also needs to record changes in the agreed sources: a decision left in a private conversation will remain outside this workflow."
        ]
      ]
    },
    {
      "heading": "Set up one reliable route to current context",
      "paragraphs": [
        "Apply the same approach to one small task your workplace permits AI to perform. Work with the person responsible for the process to agree:"
      ],
      "bullets": [
        "Which sources belong in the context. Begin with the records that define the task, its requirements and current decisions. Limit access to what the task needs, and add sources when the output reveals a relevant gap.",
        "How changes reach it. Name where updates will be recorded and when the agent should retrieve them. A recurring draft should use current records each time it runs.",
        "What happens when information is missing or conflicts. Have the agent flag the gap for someone who can decide, before proceeding."
      ]
    },
    {
      "heading": "Test whether the revised flow works",
      "paragraphs": [
        "Use a few completed cases whose correct outcomes you know. Keep the request the same and compare the result with the original context and the improved context. Check whether the agent uses the relevant requirement or decision and produces a more accurate, usable draft.",
        "Then test a later change in a safe trial: update an agreed source and run the task again without telling the agent the answer. Can it retrieve the change and apply it? In the supplier example, the check is whether the next reminder reflects the newly confirmed date.",
        "If it misses the update, establish whether the source was inaccessible, the retrieval step was skipped or the information was misunderstood. Fix that part of the workflow and repeat the test. Managers should also check the effort needed to maintain the sources and review drafts before increasing the volume of work.",
        [
          "The ",
          {
            "text": "Conference Board’s September report on work redesign",
            "href": "https://www.conference-board.org/publications/framework-for-agentic-AI-and-work-redesign"
          },
          " recommends providing the data, permissions and quality checks that agents need. Start small, inspect the output and expand the context only where it improves the result. If you need to choose a task first, the ",
          {
            "text": "20-minute task audit",
            "href": "/blog/how-ai-is-changing-everyday-work/"
          },
          " offers a starting point."
        ]
      ]
    },
    {
      "paragraphs": [
        [
          "If that first workflow works reliably, ",
          {
            "text": "check what needs to be in place before adding more agents",
            "href": "/blog/scaling-ai-agents-at-work/"
          },
          "."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "Hua and Lian, WorkWorlds: An Infrastructure for Evaluating AI Agents on Workplace Tasks (preprint, version 2)",
      "url": "https://arxiv.org/html/2609.23806v2",
      "date": "23 September 2026"
    },
    {
      "title": "The Conference Board, A Framework for Agentic AI and Work Redesign",
      "url": "https://www.conference-board.org/publications/framework-for-agentic-AI-and-work-redesign",
      "date": "24 September 2026"
    },
    {
      "title": "Anthropic, Effective context engineering for AI agents",
      "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      "date": "29 September 2025"
    },
    {
      "title": "OWASP, LLM06:2025 Excessive Agency",
      "url": "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
      "date": "2025 guidance; checked 12 October 2026"
    }
  ],
  "related": [
    "how-ai-is-changing-everyday-work",
    "when-ai-makes-work-more-complex",
    "where-does-ai-saved-time-go"
  ]
},

{
  "slug": "staff-challenge-ai-decisions-work",
  "title": "Staff Should Be Able to Challenge AI Decisions at Work",
  "description": "Staff need a way to challenge AI decisions and a regular review of how multiple AI changes affect results, workload and working life.",
  "category": "AI Policy, Risk and Workplace Culture",
  "type": "Opinion",
  "date": "2026-10-09",
  "readTime": "5 min read",
  "profiles": [
    "team-coordinators"
  ],
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Four colleagues discussing a workplace decision beside a blank whiteboard",
    "width": 1594,
    "height": 986
  },
  "intro": "I think staff should have a clear way to challenge how AI changes their work. If a tool starts allocating tasks or shaping expectations, they need to know who can reconsider the decision. They also need opportunities to discuss how AI adoption is affecting working life as a whole. Several changes can add up to pressures that a review of one tool would miss.",
  "sections": [
    {
      "heading": "Influence belongs in the rollout plan",
      "paragraphs": [
        [
          "In findings published on 6 October, ",
          {
            "text": "Gallup reports",
            "href": "https://news.gallup.com/poll/714602/benefits-work-unevenly-distributed.aspx"
          },
          " that 52% of surveyed US employees had less influence over the adoption of new technology than they wanted. That question covers technology broadly. The American Job Quality Study surveyed 15,482 employees between January and March 2026."
        ],
        "For me, this raises a practical question for AI adoption: which decisions can staff influence while there is still time to change them? Explaining a finished plan may help people understand it. Involving them earlier gives the organisation a chance to discover whether the plan will work.",
        [
          "UK workplace body Acas ",
          {
            "text": "advises employers",
            "href": "https://www.acas.org.uk/consulting-employees/when-to-hold-a-consultation"
          },
          " to consult staff and their representatives when a change is identified, before a final decision. That timing is a useful principle for an AI rollout: make the choices still open clear, and involve the people who understand their consequences."
        ]
      ]
    },
    {
      "heading": "A sensible allocation can still miss the work",
      "paragraphs": [
        "As a hypothetical example, imagine a manager testing an AI assistant that proposes how to divide incoming work. It uses the team’s task records to suggest an even number of assignments for each person. The manager reviews the plan before using it.",
        "A colleague points out that some assignments involve resolving disputed customer requirements. The records show a single task, while the work can take several conversations. Another colleague has agreed time for mentoring a new starter. Neither commitment is visible in the information supplied to the assistant.",
        [
          "Resolving these competing demands is part of the ",
          {
            "text": "Team Coordinators",
            "href": "/profiles/team-coordinators/"
          },
          " Work Profile. The manager checks the examples with staff, agrees how to account for complex cases and mentoring, then supplies that context to the assistant. The team tries the revised allocation and reviews missed deadlines and overtime after a week."
        ],
        "The AI proposal improves because people can question its assumptions and change the information and priorities behind it. A feedback form that reaches nobody with authority would leave the same problem in place."
      ]
    },
    {
      "heading": "Managers still have to make a decision",
      "paragraphs": [
        "The strongest objection is speed. Managers cannot reopen every routine assignment, and colleagues may disagree about what is fair. An AI system that works well could lose much of its usefulness if every output requires a meeting.",
        "I would keep routine decisions within agreed boundaries and give staff a clear route for material exceptions. A repeated workload problem deserves attention; a familiar allocation that fits the agreed rules can proceed. Managers should explain why they accept or reject a challenge, with employee representatives involved where appropriate.",
        "I would support a lighter review process when experience shows that the tool handles the relevant circumstances reliably and staff can still correct an exception promptly. Repeated complaints, rushed reviews or unexplained overrides would strengthen the case for closer scrutiny."
      ]
    },
    {
      "heading": "Make the route usable during ordinary work",
      "paragraphs": [
        "Before introducing an AI-driven change, a manager should be able to answer these questions in plain language:"
      ],
      "bullets": [
        "What can staff question? Name the decisions or effects they can raise, such as unsuitable assignments, missing context or a workload that cannot be sustained.",
        "Who can act? Identify the person responsible for reviewing the concern and deciding whether to adjust the tool, change the process or pause the affected use.",
        "When will they hear back? Set a response time that fits the consequences. Explain how urgent problems will be handled while the concern is being reviewed."
      ]
    },
    {
      "heading": "Keep reviewing the overall effect of AI",
      "paragraphs": [
        "A challenge route deals with a particular concern. The cumulative effects of AI also need attention. In the allocation example, another tool might speed up drafting while a third produces more requests for approval. Each change could look useful on its own, while their combined effect leaves the team with more decisions and less time to make them.",
        "Alongside checks on individual changes, I would keep a regular review of AI adoption as a whole. A quarterly check could provide structure, with staff able to share observations between reviews. Ask whether AI is improving the work, where it creates extra effort, and how it affects workload, learning and relationships across teams."
      ]
    },
    {
      "heading": "Listen to staff and act on what you hear",
      "paragraphs": [
        [
          "Short staff surveys can help track how those experiences change. Focus groups can explore the reasons, while informal discussions such as ",
          {
            "text": "Lean Coffee sessions",
            "href": "https://leancoffee.org/"
          },
          " give staff room to choose the issues they want to discuss. Use an approach that fits the organisation and gives people a fair chance to contribute."
        ],
        "Managers should compare what staff report with results such as quality, delays and overtime. Share what has been learnt, agree any adjustments and keep listening as the work evolves. Staff should be able to raise an urgent concern when it arises, without waiting for the quarterly conversation."
      ]
    },
    {
      "heading": "Bring the conversation into your own work",
      "paragraphs": [
        [
          "The ",
          {
            "text": "guide to talking with staff about AI",
            "href": "/blog/how-employers-should-talk-about-ai/"
          },
          " can help with the wider conversation. The test here is whether a concern reaches someone who can make a decision and whether staff hear the reason for it."
        ],
        "If your own work is changing, bring one concrete example to your manager or representative: what the AI-assisted process missed, how it affected the work, and what you want reconsidered. Ask who will decide and when you should expect an answer.",
        "Over time, look at both the concerns raised and the wider pattern of staff experience. Which changes helped? Where are pressures accumulating, and what needs adjusting? Staff influence becomes credible when those observations shape decisions and people hear what happened next."
      ]
    }
  ],
  "sources": [
    {
      "title": "Gallup, AI Benefits at Work Unevenly Distributed",
      "url": "https://news.gallup.com/poll/714602/benefits-work-unevenly-distributed.aspx",
      "date": "6 October 2026"
    },
    {
      "title": "Acas, What to consult on",
      "url": "https://www.acas.org.uk/consulting-employees/when-to-hold-a-consultation",
      "date": "Updated 10 August 2026"
    }
  ],
  "related": [
    "how-employers-should-talk-about-ai",
    "where-does-ai-saved-time-go"
  ]
},

{
  "slug": "when-ai-makes-work-more-complex",
  "title": "What to Do When AI Makes Your Work More Complex",
  "description": "AI can speed up a task while making the work around it harder. Explore what has changed, find where you get stuck and choose a manageable next step.",
  "category": "Human Value, Skills and Leadership",
  "type": "Coaching",
  "date": "2026-10-08",
  "readTime": "4 min read",
  "profiles": [],
  "intro": "AI helps you finish a task faster, yet the working day feels harder. There may be more output to check, more decisions to make or more difficult cases reaching you. Before deciding you need another AI course, take one piece of work and ask what has become more demanding.",
  "sections": [
    {
      "heading": "What has actually become harder?",
      "paragraphs": [
        [
          "In ",
          {
            "text": "findings published on 1 October",
            "href": "https://www.pwc.co.uk/press-room/press-releases/research-commentary/2026/one-in-five-uk-employees-are-now-using-ai-everyday-at-work-but-4.html"
          },
          ", PwC reported that 45% of UK AI users said their role had become more complex, while 44% reported a heavier workload. Its 2026 workforce survey included 2,023 UK workers. If that sounds familiar, where do you feel the extra demand?"
        ],
        "Choose a recent piece of AI-assisted work that took more effort than you expected. Trace it from the request to the result, including the checking, decisions and follow-up. Where did you get stuck?",
        "Try to describe the change precisely. “The AI produces three drafts in minutes, but I now have to resolve conflicting feedback on all three” gives you something to investigate. “Everything is more complicated” leaves you with nowhere to start."
      ]
    },
    {
      "heading": "What is causing the extra effort?",
      "paragraphs": [
        "Look at that difficult point before judging your own ability. Has the amount of work increased? Are you dealing with harder decisions because AI handles the routine steps? Or has faster production exposed an unclear requirement or a dependency on someone else?",
        "Write your best explanation and one observation that supports it. Then consider another explanation. A longer review might mean the AI output needs correction, or it might mean colleagues disagree about the result they want. Those problems call for different responses.",
        "If you are unsure, choose someone close to the work and review one example together within the next week. Ask them to help you locate the extra effort. Keep the question open until you have looked at the actual work."
      ]
    },
    {
      "heading": "An example: when routine enquiries move to AI",
      "paragraphs": [
        [
          "As a hypothetical example, imagine an adviser whose AI assistant now handles routine delivery enquiries. The customers reaching her increasingly need exceptions or help with broken promises. This is ",
          {
            "text": "Relationship Workers",
            "href": "/profiles/relationship-workers/"
          },
          " work, but the question is the same: what has changed in the work reaching the person?"
        ],
        "One customer has waited through two delayed appliance deliveries. The AI offers a refund, but the adviser learns that the customer would accept a different model if delivery could be guaranteed. She can explore that option with AI, yet needs the warehouse to confirm availability and an authorised colleague to agree the commitment.",
        "Her next step depends on where she gets stuck. If she struggles to uncover what the customer needs, supported practice may help. If she understands the need but cannot get a delivery decision, she needs a clearer route to the decision-maker. More training alone would leave that delay in place."
      ]
    },
    {
      "heading": "Which change would help most?",
      "paragraphs": [
        "Return to your own example. Complete this sentence: “This work would become more manageable if ___.” Use your answer to choose a small next step."
      ],
      "bullets": [
        "If a skill gap is slowing you down, choose one judgement or technique to practise on real work, with feedback from someone experienced. Decide what you want to do better, such as spotting a weak assumption or asking a question that clarifies the request.",
        "If missing context or unclear responsibility is the problem, ask for the information or decision you need. You might clarify which result matters before asking AI for more options, or agree who can resolve conflicting instructions.",
        "If the volume has grown beyond what you can check properly, discuss priorities and capacity. Bring an example of the time spent reviewing and correcting the output. Explore fewer versions, a narrower scope or more time for review.",
        "If the cause is still unclear, agree a short observation period. For the next week, note where one recurring task stalls and discuss those examples with the person who owns the workflow."
      ]
    },
    {
      "heading": "How will you know it helped?",
      "paragraphs": [
        "Take the proposed change to someone who can support it: your manager, a colleague or the client who sets the brief. Ask to try it on a bounded piece of work and agree a review date. You might say: “AI has made drafting faster, but reviewing several versions is taking longer. Could we agree the brief first and review one version next week?”",
        "Choose a useful sign of improvement. That could be fewer corrections, a quicker decision or less repeated work. Check the human effort too: did you have enough time to think, and did the change reduce pressure or simply move it to a colleague?",
        [
          "At the review, decide whether to keep the change, adjust it or investigate a different cause. If you discover a development need, ",
          {
            "text": "AI Training Needs Time to Practise at Work",
            "href": "/blog/ai-training-time-practise-work/"
          },
          " explores how to make room for that learning."
        ]
      ]
    },
    {
      "heading": "Keep the feedback loop open",
      "paragraphs": [
        "Introducing AI can have unforeseen effects on the work around it. It is difficult to get everything right in one attempt. An ongoing loop of experiment → feedback → review → refine gives you a way to learn from what happens and improve the approach.",
        "Managers and leaders should encourage the people involved to give feedback, including when the change creates extra work or makes a task harder. Ask what they are noticing, review it together and be open to changing the plan. Show how their feedback has shaped the next experiment."
      ]
    }
  ],
  "sources": [
    {
      "title": "PwC UK, One in five UK employees are now using AI everyday at work but 44% report a heavier workload",
      "url": "https://www.pwc.co.uk/press-room/press-releases/research-commentary/2026/one-in-five-uk-employees-are-now-using-ai-everyday-at-work-but-4.html",
      "date": "1 October 2026"
    }
  ],
  "related": [
    "which-human-skills-become-more-valuable",
    "ai-training-time-practise-work"
  ],
  "heroImage": {
    "src": "/human-skills-value.webp",
    "alt": "Three colleagues examining a piece of work and considering a decision together",
    "width": 1594,
    "height": 986
  }
},

{
  "slug": "ai-professional-advice-client-value",
  "title": "AI and Professional Advice: What Are Clients Paying For Now?",
  "description": "Thomson Reuters’ latest analysis raises a question for advisors: when AI makes routine answers cheaper, how does your work improve a client’s decision?",
  "category": "AI Job News and Current Affairs",
  "type": "News reflection",
  "date": "2026-10-07",
  "readTime": "4 min read",
  "profiles": [
    "professional-advisors"
  ],
  "intro": [
    "On 2 October 2026, the Thomson Reuters Institute published ",
    {
      "text": "an analysis of AI and the value of tax advice",
      "href": "https://www.thomsonreuters.com/en/institute/articles/what-are-you-actually-charging-for"
    },
    ". It argues that firms need to reconsider what clients are paying for as routine preparation becomes automated. I think the question reaches beyond accounting: if a client can get a plausible answer from AI, what does involving you change?"
  ],
  "sections": [
    {
      "heading": "Clients are asking for better work from AI",
      "paragraphs": [
        [
          "The analysis draws on Thomson Reuters’ ",
          {
            "text": "Future of Professionals Report 2026",
            "href": "https://www.thomsonreuters.com/en/institute/future-of-professionals-2026/report"
          },
          ", released on 22 June. Its global survey covered 1,816 professionals across law, tax, audit, accounting, compliance, risk and global trade, in 62 countries. Fieldwork took place in March and April."
        ],
        "The report says 78% of corporate clients consider AI-enabled quality improvements from professional service providers very important or essential. Only 6% say most or all of their providers deliver those improvements.",
        "The October article applies that concern to tax firms and argues for more proactive advice and pricing that reflects judgement. While Thomson Reuters’ view may be influenced by its commercial interest in selling professional AI products, the clients’ expectations are still worth taking seriously."
      ]
    },
    {
      "heading": "My reading: a quicker answer changes the starting point",
      "paragraphs": [
        "A client who arrives with an AI-generated explanation may need less time spent on the basics. They may ask you to assess a proposed course of action, resolve an uncertainty or help them make it work. That changes the service they are likely to value.",
        "AI can produce plans, options and answers quickly, but their usefulness depends on the questions asked and the context provided. Clients may lack the experience, knowledge or time to give AI the input it needs.",
        [
          "That gives ",
          {
            "text": "Professional Advisors",
            "href": "/profiles/professional-advisors/"
          },
          " an important role in shaping the question. What is the client trying to achieve? Which circumstances would change the answer? An advisor can help establish that context before AI begins producing recommendations."
        ],
        "I would look for value across that whole process: helping the client ask a useful question, providing the relevant context, then assessing and applying the answer. Each contribution can improve the decision the client makes."
      ]
    },
    {
      "heading": "What that could look like in a client decision",
      "paragraphs": [
        "As a hypothetical example, imagine an operations consultant advising a small retailer. The client has asked AI how to launch next-day delivery and received a detailed plan. The consultant starts by asking: “What do customers need from delivery, and which promises can the business reliably keep?”",
        "Conversations with customers and warehouse staff reveal that predictable delivery dates matter most. The carrier also collects only in the morning. With this context, the consultant uses an approved AI tool to compare a limited next-day service with a dependable two-day offer.",
        "The client chooses to trial the two-day offer. They agree to check missed delivery promises, complaints and warehouse overtime after two weeks. Asking a better question gave the AI work a clearer purpose and helped the client choose a service they could test."
      ]
    },
    {
      "heading": "There is still a place for routine services",
      "paragraphs": [
        "Some clients need a straightforward task completed accurately at a fair price. Efficient routine work can remain a useful service, and firms may use AI to serve more clients. Others need substantial help with a difficult decision. Both offers need clear expectations about quality and responsibility.",
        [
          "For anyone worried about falling demand, ",
          {
            "text": "Will AI Replace My Job?",
            "href": "/blog/will-ai-replace-my-job/"
          },
          " offers questions for checking what has actually changed. The same inquiry applies to a client relationship."
        ]
      ]
    },
    {
      "heading": "Bring one real decision into your next client conversation",
      "paragraphs": [
        "Choose a recent assignment where the client already had an AI answer, or could reasonably have obtained one. Ask which part they could handle themselves and where they needed your help. Consider whether you helped frame the question, supplied missing context or improved how the answer was used. Discuss what that changed for the client.",
        "In the retailer example, the consultant helped the client examine what customers needed before committing to a faster service. That explains her contribution more clearly than saying that she used AI to prepare a plan.",
        [
          "If those conversations suggest your service needs to change, the ",
          {
            "text": "Professional Advisors walkthrough",
            "href": "/profiles/professional-advisors/"
          },
          " connects client self-service to a personal SWOT, a development goal and a first action. Start with the client decision you can improve, then work out what you need to learn or change to do it well."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "Thomson Reuters Institute, If AI can do the work, then what are you actually charging for?",
      "url": "https://www.thomsonreuters.com/en/institute/articles/what-are-you-actually-charging-for",
      "date": "2 October 2026"
    },
    {
      "title": "Thomson Reuters, Future of Professionals Report 2026",
      "url": "https://www.thomsonreuters.com/en/institute/future-of-professionals-2026/report",
      "date": "22 June 2026"
    },
    {
      "title": "Thomson Reuters, Future of Professionals report release announcement",
      "url": "https://www.thomsonreuters.com/en/press-releases/2026/june/ai-is-ready-but-firms-are-not-how-falling-behind-on-ai-implementation-is-costing-clients-and-talent",
      "date": "22 June 2026"
    }
  ],
  "related": [
    "will-ai-replace-my-job",
    "which-human-skills-become-more-valuable"
  ],
  "heroImage": {
    "src": "/blog/advisor-client-question-context-v2.webp",
    "alt": "An advisor and client clarify a question together over a blank page, with a laptop beside them.",
    "width": 1584,
    "height": 993
  }
},

{
  "slug": "show-your-value-ai-assisted-developer",
  "title": "If AI Wrote the Code, What Did You Contribute?",
  "description": "If AI helped write the code, what did you contribute? Two business-logic examples show how a developer’s analysis improves an AI-built order-allocation tool.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Knowledge / Advice",
  "date": "2026-10-06",
  "readTime": "6 min read",
  "profiles": [
    "digital-builders",
    "analysts"
  ],
  "heroImage": {
    "src": "/everyday-work-audit.webp",
    "alt": "A professional mapping a work process beside a laptop",
    "width": 1594,
    "height": 986
  },
  "intro": "In a developer job interview, you describe a project built with AI assistance. The interviewer asks: “If AI helped write the code, what did you contribute?” A useful answer shows where your understanding changed what the AI produced—and how you checked that the change helped.",
  "sections": [
    {
      "heading": "The code needs a business decision to implement",
      "paragraphs": [
        [
          "Imagine a developer discussing an order-allocation tool in an interview. In this hypothetical project, a distributor has more orders than stock and wants a system to recommend which orders it can fulfil. The developer uses an approved coding agent to build the prototype. For ",
          {
            "text": "Digital Builders",
            "href": "/profiles/digital-builders/"
          },
          ", a capable agent can handle much of the implementation, including standard checks and tests."
        ],
        "The harder work in this project lies in two decisions: which stock is genuinely available, and whose order takes priority when there is not enough. The records contain quantities, dates and customer details. The rules people use to make those decisions are scattered across departments, with some still disputed.",
        "The developer investigates those rules with the people responsible for them. Her interview answer can show how that analysis shaped the system the agent built."
      ]
    },
    {
      "heading": "1. Work out which stock the business can actually promise",
      "paragraphs": [
        "The warehouse system shows 120 units on hand. Sales expects the tool to treat them as available. Finance says 30 belong to a supplier under a consignment arrangement. Service has set aside another 20 for warranty replacements. Neither condition appears in the quantity field.",
        "The coding agent can help trace stock movements and identify conflicting records. But the developer still needs to establish what these entries mean for this business. She examines the supplier arrangement with purchasing and asks service how it uses the reserve. She finds that consignment units can be sold through the normal process. The service reserve can be released only when the service manager confirms that incoming stock will cover outstanding warranty commitments.",
        "Subtracting every reservation would unnecessarily block sales. Counting everything on hand could promise units that service needs. The developer maps the stock states and asks the responsible managers to agree when each can be used. She then gives the agent those rules to implement, including the approval needed to release the service reserve.",
        "The resulting tool shows what can be promised now and which additional units depend on a decision. To check it, she takes a past allocation case and works through it with purchasing and service. They compare the recommendation with the obligations that applied at the time.",
        "Her contribution is the analysis that makes “available stock” meaningful. More elaborate code would not resolve the disagreement about what the business was entitled or willing to promise."
      ]
    },
    {
      "heading": "2. Resolve priorities that a simple ranking would hide",
      "paragraphs": [
        "Now two customers want the remaining stock. One has an older order and a larger account. The other needs a smaller quantity to keep a production line running. Sales favours the larger account; operations points to the disruption the smaller customer would face. A first-come-first-served rule and a revenue ranking would produce different answers.",
        "The developer looks at how previous shortages were handled and asks what commitments were made to each customer. She discovers that the larger account’s order can be split across two deliveries without missing its agreed deadline. The smaller customer has little usable stock left, but the urgency entered by sales has not been confirmed with the customer.",
        "She uses the agent to compare possible allocations against those facts. One option would supply the smaller order now and split the larger delivery. That option depends on confirming the smaller customer’s need and the replenishment date. She brings the trade-off to the commercial and operations leads, who own the decision.",
        "Once they agree the approach, she translates it into system behaviour. The tool checks whether a split delivery can meet an existing commitment. It flags unconfirmed urgency and shows the consequences of each option. When commitments conflict, it asks for an authorised decision rather than silently choosing a customer.",
        "She checks the prototype against historical shortage cases with the people who handled them. A disagreement becomes a question about the rule or the evidence behind it. Passing tests against an invented ranking would have told her very little about whether the recommendation was acceptable.",
        "Here, the developer’s value is in finding the hidden commitments and making a disputed trade-off visible. A coding agent could propose the same options with enough context. She can explain how she obtained that context and got the business decision reflected in the implementation."
      ]
    },
    {
      "heading": "Explain how your analysis improved the AI output",
      "paragraphs": [
        "In the interview, the developer could say:",
        "“The agent built the allocation prototype. I investigated why the stock figure could not be used directly and agreed release rules with purchasing and service. I also found that order age and account size missed some delivery commitments. I worked through the competing allocations with the commercial and operations leads, then used the agent to implement the agreed checks and approval points. We reviewed past shortage cases to see whether the recommendations reflected those commitments.”",
        "That gives the interviewer two decisions to explore. The developer can show what the initial rules missed, what she learned from the business and how the revised system behaved. She can also identify the decisions that remained with managers.",
        [
          "There is a current hiring context for demonstrating this kind of work. In its ",
          {
            "text": "5 October workforce report",
            "href": "https://newsroom.workday.com/2026-10-05-Workday-Global-Workforce-Report-AI-Is-Rewriting-Jobs-More-Than-Its-Cutting-Them"
          },
          ", Workday analysed requisitions from roughly 550 enterprise employers using its recruiting software. Demand for hands-on AI skills, including building tools and automating workflows, rose 51% between September 2025 and July 2026. A project like the allocation tool gives an applicant a way to demonstrate that hands-on work."
        ]
      ]
    },
    {
      "heading": "A developer’s job can contain several kinds of work",
      "paragraphs": [
        [
          "The job title in this example is developer. Building the tool is ",
          {
            "text": "Digital Builder",
            "href": "/profiles/digital-builders/"
          },
          " work. Investigating what the stock records mean, comparing allocations and testing the evidence behind a recommendation is ",
          {
            "text": "Analyst",
            "href": "/profiles/analysts/"
          },
          " work. Both contribute to the result."
        ],
        "That mix gives the developer a more useful starting point for a career plan. She may be comfortable implementing agreed rules but less confident investigating conflicting requirements. Her next goal could be to lead the analysis of one allocation rule, with an experienced colleague reviewing her findings before implementation. If she already does that analysis well, she can make it visible through the decisions it improves.",
        [
          "The ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " helps you uncover the Work Profile mix inside your own job title. Use that mix to build your personal SWOT, choose what you need to develop and turn it into a goal and action. In this case, learning another coding tool would address only part of the work."
        ]
      ]
    },
    {
      "heading": "Look for the business question behind your code",
      "paragraphs": [
        "Before your next interview, revisit an AI-assisted project where the requirements were incomplete or contested. Find a decision you helped clarify. What did you have to learn from users, records or other teams before the agent could build the right behaviour?",
        "Compare the initial approach with the agreed result. Show how your analysis changed a rule, a recommendation or a decision that needed approval. Use a permitted example to explain the consequence, and describe how you checked it with the people responsible.",
        "If your contribution so far has mainly been accepting generated code, look for an unresolved business question in the project. Investigate it with a colleague who knows the work. Then use the agent to explore options and implement the decision once it has been agreed.",
        [
          "The ",
          {
            "text": "Digital Builders walkthrough",
            "href": "/profiles/digital-builders/"
          },
          " explores system understanding and delivery ownership as areas to develop. An interview example becomes stronger when you can show how that understanding helped AI produce something the business could use."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "Workday, Global Workforce Report: AI Is Rewriting Jobs More Than It’s Cutting Them",
      "url": "https://newsroom.workday.com/2026-10-05-Workday-Global-Workforce-Report-AI-Is-Rewriting-Jobs-More-Than-Its-Cutting-Them",
      "date": "5 October 2026"
    }
  ],
  "related": [
    "will-ai-replace-my-job",
    "which-human-skills-become-more-valuable",
    "ai-training-time-practise-work"
  ]
},

{
  "slug": "where-does-ai-saved-time-go",
  "profiles": [
    "output-creators"
  ],
  "title": "AI Saves Time at Work. Who Decides What Happens Next?",
  "description": "Faster AI drafts can lead to better work or simply more work. Agree how to use the capacity gained before raising workload expectations.",
  "category": "AI and Workplace Change",
  "type": "Opinion",
  "date": "2026-10-05",
  "readTime": "6 min read",
  "heroImage": {
    "src": "/employers-ai-conversation.webp",
    "alt": "Colleagues discussing a change to their work beside a whiteboard",
    "width": 1594,
    "height": 986
  },
  "intro": "When AI helps a team finish work sooner, the next question is what to do with the time gained. I think that deserves a conversation before workload targets rise. A faster task could make room for work that has been neglected, and the people doing it should have a chance to make that case.",
  "sections": [
    {
      "paragraphs": [
        [
          "Before deciding how to use the time, ",
          {
            "text": "trace one workflow from request to completion",
            "href": "/blog/where-work-goes-when-ai-speeds-up-a-task/"
          },
          "."
        ]
      ]
    },
    {
      "heading": "First, establish what time has actually been saved",
      "paragraphs": [
        "Finishing an AI-generated draft quickly feels like progress. But the useful saving becomes clear only after the draft has been checked and the work has reached the person who needs it. Extra corrections or a slow approval can absorb much of the time gained.",
        [
          "That gap between faster tasks and wider improvement appears in Gallup’s ",
          {
            "text": "workplace productivity overview",
            "href": "https://www.gallup.com/workplace/713063/ai-workplace-productivity.aspx"
          },
          ", updated on 30 September. Its discussion of US employee surveys describes positive productivity perceptions, with benefits concentrated in individual tasks. Those perceptions are a useful starting point for investigating the complete process. They leave the amount of capacity available for other work to be established."
        ],
        "Once a team has evidence of a saving, it can consider where that capacity would do the most good. The choice becomes clearer when there is a specific problem to solve."
      ]
    },
    {
      "heading": "Use the saving to address a problem the team already has",
      "paragraphs": [
        "As a hypothetical example, imagine a sales team using an approved AI tool to draft proposals from permitted product information and customer requirements. Staff verify the claims and pricing before sending anything to the customer. After allowing for those checks, they find the process takes less time.",
        "The manager sees an opportunity to produce more proposals each week. The salespeople see another possibility. Several previous proposals needed major revisions because the team had misunderstood the customer’s implementation constraints.",
        "They suggest using some of the saved drafting time for a customer conversation before finalising the recommendation. The salesperson would check what could make implementation difficult and adjust the offer accordingly. AI would handle more of the writing, freeing time to improve the fit of the proposal.",
        "That gives the manager a concrete alternative to consider. The team is connecting the capacity gained to a problem that already costs it time and weakens its work."
      ]
    },
    {
      "heading": "Make room for the proposed change to work",
      "paragraphs": [
        "The customer conversation will only help if the salesperson can act on what they learn. They need access to the customer and permission to adjust the recommendation. If every adjustment gets stuck in the existing approval process, the proposal may still take just as long to complete.",
        [
          "Changes of this kind feature in a ",
          {
            "text": "BCG study published on 24 September",
            "href": "https://www.bcg.com/publications/2026/companies-use-ai-to-redesign-work"
          },
          ". Its qualitative interviews with 50 selected companies across ten countries describe shifts in responsibilities and decision-making as firms develop their use of AI. These practices offer ideas to examine in your own workplace, with the needs of the work guiding which changes make sense."
        ],
        "For the sales team, the next conversation therefore needs to cover how recommendations can change as well as how staff spend their time. Someone must be responsible for resolving that question before the trial starts."
      ]
    },
    {
      "heading": "Compare that proposal with the case for more output",
      "paragraphs": [
        "Even with those arrangements in place, the manager may prefer to raise the proposal target. Customers could be waiting, and reducing the backlog might bring a greater benefit than spending longer on each offer. Budget constraints may also limit the options.",
        "I would support a higher target when repeated results show the complete process is faster, quality remains acceptable and the workload is sustainable. Fewer customer delays would strengthen that case. If proposals keep returning for major revision, the team has a stronger reason to investigate customer fit first.",
        "Before choosing either approach, the manager also needs to consider what the new pace would mean for the people involved."
      ]
    },
    {
      "heading": "Keep the pace sustainable for people",
      "paragraphs": [
        "AI can produce drafts far faster than people can assess them. In the sales example, a sharp rise in proposals could leave the same staff checking more claims and making more customer decisions each day. If every proposal depends on their judgement, pressure builds at that point in the process.",
        "Shorter deadlines can spread that pressure to colleagues too. The person approving prices may receive more requests marked urgent, even though their own work takes just as long. A saving in one task can become a faster pace of work for everyone around it.",
        "I think managers and leaders should leave room for careful decisions and unexpected problems when setting targets. Some of the gain could reduce overtime or give staff breathing space. Directing it all towards more and faster deliverables risks making the human workload harder to sustain.",
        "The trial should therefore test whether people can maintain the proposed pace alongside the improvement in results."
      ]
    },
    {
      "heading": "Agree a trial before changing expectations",
      "paragraphs": [
        "For this sales team, a limited trial could keep the existing volume target while staff test the additional customer conversations. They would record the time spent on the complete proposal and the substantial revisions needed after customer feedback. They would also check whether reviews spill into overtime or leave colleagues waiting. At the review, the manager could judge both the value of the conversations and the pressure on staff.",
        [
          "Planning the use of productivity gains, then revisiting that plan against verified results, is also part of the Conference Board’s ",
          {
            "text": "24 September briefing on agentic AI and work redesign",
            "href": "https://www.conference-board.org/publications/framework-for-agentic-AI-and-work-redesign"
          },
          ". The briefing draws on executive interviews and other research sessions. Although it concerns AI agents, I would apply the same discipline to ordinary workplace AI tools."
        ],
        "If AI is saving time in your own work, bring a similarly specific proposal to your next workload conversation:"
      ],
      "bullets": [
        "Explain the saving across the complete task, including checking and rework. Where you only have an estimate, identify what still needs testing.",
        "Name the problem you would address with that capacity and the result you expect. Explain why it is worth considering alongside greater output.",
        "Agree a trial period and the workload expectations that apply during it. Record what you will measure and who will review the results.",
        "Check the impact on people who review or approve the work. Discuss workload with them and watch for overtime or rushed checks. Agree when to adjust the pace if the work becomes difficult to sustain."
      ]
    },
    {
      "paragraphs": [
        "The trial also gives you something useful for a conversation about your role. In the sales example, staff would have evidence of how their customer judgement improves AI-supported proposals.",
        [
          "You can carry that evidence into your ",
          {
            "text": "ADAPTOR AI-Era SWOT",
            "href": "/framework/"
          },
          ". Faster drafting may expose part of an ",
          {
            "text": "Output Creator",
            "href": "/profiles/output-creators/"
          },
          "’s work. Taking greater responsibility for customer fit creates an opportunity to develop ",
          {
            "text": "Relationship Worker",
            "href": "/profiles/relationship-workers/"
          },
          " skills. A short-term goal could be to demonstrate that contribution through the trial, then use the results to discuss how your role could develop."
        ],
        "You may have limited influence over the final allocation of time. A practical proposal gives your manager an option to assess while expectations are still being discussed."
      ]
    }
  ],
  "sources": [
    {
      "title": "Gallup, AI and Workplace Productivity: What Leaders Need to Know",
      "url": "https://www.gallup.com/workplace/713063/ai-workplace-productivity.aspx",
      "date": "27 July 2026; updated 30 September 2026"
    },
    {
      "title": "BCG, Five Ways That AI Front-Runners Change How Work Gets Done",
      "url": "https://www.bcg.com/publications/2026/companies-use-ai-to-redesign-work",
      "date": "24 September 2026"
    },
    {
      "title": "The Conference Board, A Framework for Agentic AI and Work Redesign",
      "url": "https://www.conference-board.org/publications/framework-for-agentic-AI-and-work-redesign",
      "date": "24 September 2026"
    }
  ],
  "related": [
    "how-ai-is-changing-everyday-work",
    "which-human-skills-become-more-valuable"
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Linked to the guide for measuring work from request to completion."
},

{
  "slug": "can-you-use-ai-tool-at-work",
  "profiles": [
    "administrative-operators"
  ],
  "title": "Can You Use That AI Tool at Work? Start With the Task",
  "description": "Using AI at work? Check the task and company guidance, judge when an unapproved tool is suitable, and validate automation before it reaches critical data.",
  "category": "AI Policy, Risk and Workplace Culture",
  "type": "Coaching",
  "date": "2026-10-02",
  "readTime": "5 min read",
  "heroImage": {
    "src": "/blog/ai-tool-permission-hero.webp",
    "alt": "A person checks a paper list beside meeting notes and a laptop",
    "width": 1440,
    "height": 901
  },
  "intro": "Start with your employer’s rules for the tool, the task and the information involved. If the proposed use is unclear, ask the person responsible before sharing work data or connecting a company system. Agree who will check the result before it affects records, customers or decisions.",
  "sections": [
    {
      "paragraphs": [
        "A colleague shows you an AI tool that turns meeting notes into actions. Before using it, consider the task and the information involved. An approved tool may already have clear company guidelines. With an unapproved tool, summarising a public report presents a different judgement from uploading client notes or connecting company systems."
      ]
    },
    {
      "heading": "The gap between encouragement and permission",
      "paragraphs": [
        [
          "In its ",
          {
            "text": "30 September article on AI agents",
            "href": "https://www.gartner.com/en/articles/agentic-ai-oversight"
          },
          ", Gartner describes employees building and using automations outside formal oversight. It recommends assessing the sensitivity of the information an agent can access alongside how much it can do on its own. Those two questions are useful even for a small workplace experiment."
        ],
        [
          "A ",
          {
            "text": "survey released by OneTrust on 14 September",
            "href": "https://www.onetrust.com/news/onetrust-research-86-of-organizations-experienced-ai-related-incidents-yet-few-slowed-deployment/"
          },
          " adds a reason to make the approval route workable. One-third of surveyed organisations reported employees using unapproved AI because approved tools or processes were not available quickly enough. Sapio Research conducted the vendor-commissioned survey of 1,200 senior business decision-makers across eight countries. Their responses give a view of organisational experience; the permission for your own task still needs checking locally."
        ],
        "Start with the tool’s approval status and the task you want it to perform. Which route applies to your work?"
      ]
    },
    {
      "heading": "If the tool is approved, follow the existing guidance",
      "paragraphs": [
        "Your company should make clear which uses are covered and what information the tool may handle. For routine work within those conditions, use the authorised account and follow the agreed checks. You should not need to seek fresh approval for every draft.",
        "Check that the guidance covers your actual task. Permission to summarise internal documents may leave client records outside the allowed scope. Connecting the tool to another system can also introduce permissions that its original approval did not cover.",
        "If the guidance is missing or unclear, ask the tool owner to resolve the specific gap. A manager can help you find that person. Agree a date for an answer and use the existing workflow while you wait."
      ]
    },
    {
      "heading": "If the tool is unapproved, judge the proposed use",
      "paragraphs": [
        "Check your company’s guidance first. Where it permits public-data use, summarising a freely available industry report in an unapproved chatbot may be a reasonable choice. Use material you are entitled to share and check the summary against the original before relying on it.",
        "Consider what else the request reveals. A public report can become a sensitive input if your prompt includes an unpublished strategy or asks about a named client. Keep the task limited to the public material when that is all the tool needs.",
        "Use your judgement about the information and the consequences. Work through these questions:"
      ],
      "bullets": [
        "Does company guidance allow this use? If you cannot tell, ask the appropriate team to clarify.",
        "Would the tool receive only public material, or would the prompt expose confidential or personal information?",
        "Will you check a draft yourself, or could the tool affect records, decisions or other people directly?"
      ]
    },
    {
      "paragraphs": [
        "For a low-risk task within company rules, you may be able to proceed without a separate approval request. Check the output and take responsibility for how you use it.",
        "If the data boundary or permitted use is unclear, seek help from the relevant IT, security or privacy team. Describe the task so they can advise on the specific concern. Confidential data or access to company systems may need formal assessment before you proceed.",
        "If the tool would become part of a regular team workflow, consider proposing it for approval. That gives the organisation a chance to assess the supplier and provide consistent guidance. Follow any existing restrictions while that decision is pending."
      ]
    },
    {
      "heading": "Define the task before you configure the tool",
      "paragraphs": [
        "Make the required input, the work to be done and the expected output clear. For a chatbot, put those requirements into the prompt. For an automation, specify them in the workflow design.",
        [
          "As a hypothetical example, a project coordinator could use an approved chatbot to extract actions from meeting notes. Her prompt might say: “From these permitted notes, produce an action list with owners and due dates. Mark missing details as unknown. Do not infer commitments that the notes do not contain.” This action-tracking task falls within the ",
          {
            "text": "Administrative Operators",
            "href": "/profiles/administrative-operators/"
          },
          " Work Profile."
        ],
        "She would check the draft against the notes before sharing it. Client launch plans could require different data permissions, even within the same approved tool. Removing names would still leave commercially sensitive details.",
        "Decide where the workflow ends. Producing a draft list leaves the coordinator in control of what enters the project system. Automatically updating records or emailing colleagues needs a separate assessment of those actions."
      ]
    },
    {
      "heading": "Test automation before it reaches critical data",
      "paragraphs": [
        "For automation or higher-risk work, agree a test and validation plan before broad rollout or use on critical records. Apply this to approved tools too when the proposed workflow introduces those risks.",
        [
          "The voluntary ",
          {
            "text": "NIST AI Risk Management Framework",
            "href": "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/"
          },
          " calls for rigorous testing with documented results. It also includes ongoing monitoring and recovery planning. In a workplace workflow, agree what must pass and who can authorise release."
        ],
        "For the coordinator’s proposed automation, test in an isolated environment with permitted test data. Compare its action list and proposed record changes with results checked by a person. Include awkward cases before judging it ready."
      ],
      "bullets": [
        "Check missing owners, conflicting dates and ambiguous commitments. Confirm that the workflow flags uncertainty instead of inventing an answer.",
        "Verify that only the intended records can change. Test duplicate processing and what happens when a connection fails midway.",
        "Confirm the required human approval before consequential changes. Test how to stop the workflow and recover from an incorrect update.",
        "Document test cases and results, including unresolved failures. Record the responsible reviewer’s decision before a limited rollout."
      ]
    },
    {
      "paragraphs": [
        "Monitor the limited rollout before expanding it. Keep a record of errors and corrections. Revalidate when a material change to the tool or workflow could affect the result."
      ]
    },
    {
      "heading": "Make the useful next step part of normal work",
      "paragraphs": [
        "Choose the action that fits what you have found. For an approved use that works reliably, update the relevant standard operating procedure (SOP) through its usual owner. Include the permitted inputs and prompt or workflow configuration. Record the output checks and who maintains the procedure.",
        "For a permitted, low-risk use of an unapproved tool, keep the source and your checks with the work. If colleagues could benefit from using it regularly, propose an agreed approach through the relevant team. Seek clarification where the rules or risks are uncertain.",
        "For automation, keep the validation evidence with the procedure. Record the release decision and arrangements for monitoring and recovery. Colleagues adopting the workflow should be able to see its limits and the checks they must perform.",
        [
          "When the change affects a team, the ",
          {
            "text": "guide to talking with staff about AI",
            "href": "/blog/how-employers-should-talk-about-ai/"
          },
          " can help you explain the new responsibilities."
        ],
        [
          "This work can also give you evidence for your ",
          {
            "text": "ADAPTOR AI-Era SWOT",
            "href": "/framework/"
          },
          ". A validated workflow shows how your judgement improves the use of AI. An approval proposal can turn an opportunity into a concrete next action. Keep the procedure and results as evidence of the contribution you made."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "Gartner, The AI Agents You Can’t See Can Still Create Risk",
      "url": "https://www.gartner.com/en/articles/agentic-ai-oversight",
      "date": "30 September 2026"
    },
    {
      "title": "OneTrust, Research on AI-related incidents and governance",
      "url": "https://www.onetrust.com/news/onetrust-research-86-of-organizations-experienced-ai-related-incidents-yet-few-slowed-deployment/",
      "date": "14 September 2026"
    },
    {
      "title": "NIST, AI Risk Management Framework Core",
      "url": "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/",
      "date": "January 2023"
    }
  ],
  "related": [
    "how-employers-should-talk-about-ai",
    "ai-training-time-practise-work"
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Put the permission decision first and added guidance on applying policy and handling failures."
},

{
  "slug": "ai-training-time-practise-work",
  "profiles": [
    "team-coordinators"
  ],
  "title": "AI Training Needs Time to Practise at Work",
  "description": "A global workforce survey finds uneven access to learning resources. Here is a practical way to build AI practice into work and make human judgement visible.",
  "category": "Human Value, Skills and Leadership",
  "type": "Knowledge / Advice",
  "date": "2026-10-01",
  "readTime": "4 min read",
  "heroImage": {
    "src": "/blog/ai-training-practice-hero.webp",
    "alt": "Two colleagues check a practice draft against source material at a desk",
    "width": 1440,
    "height": 901
  },
  "intro": "AI use at work is growing, but reported access to learning resources is falling. PwC’s latest survey describes both shifts. A practical team question is where people can practise on real tasks, with time and feedback to improve how AI fits their work.",
  "sections": [
    {
      "paragraphs": [
        [
          "This guide is about building practice into the working week. If you are deciding what staff need to learn first, see ",
          {
            "text": "what AI training should cover",
            "href": "/blog/ai-training-more-than-tools/"
          },
          "."
        ]
      ]
    },
    {
      "heading": "A learning gap sits behind AI adoption",
      "paragraphs": [
        [
          "PwC published its ",
          {
            "text": "Global Workforce Hopes and Fears Survey 2026",
            "href": "https://www.pwc.com/gx/en/1/issues/workforce/hopes-and-fears.html"
          },
          " on 29 September. In the survey, 51% of respondents said they could access the learning and development resources they need. The figure was 59% a year earlier. Researchers gathered responses in May and June from 49,364 workers. The survey covered 48 countries and regions across 29 sectors."
        ],
        "PwC’s ‘engine room’ cohort represents 56% of respondents. Fewer than 40% said they could access those resources, compared with nearly 80% of ‘front-runners’. PwC defines the cohorts using respondents’ views of demand for their skills and the benefits they report gaining from AI. Its access question asks about learning and development resources broadly, leaving AI training and practice time within a wider measure.",
        [
          "The European Training Foundation and its partners published ",
          {
            "text": "Changing landscape of skills in the age of AI",
            "href": "https://www.cedefop.europa.eu/en/publications/2243"
          },
          " on 24 September. Listed by Cedefop, the report describes changing skill needs across many occupations. Cognitive and socio-emotional capabilities feature alongside digital and AI skills. Read together, these findings point to a practical question for managers: where can people practise new capabilities in the work they will continue to do?"
        ]
      ]
    },
    {
      "heading": "Practise at the point of work",
      "paragraphs": [
        "As a hypothetical example, imagine an operations planner using an employer-approved AI tool. It summarises open orders and suggests a sequence for the week. One order appears ready to move, but the planner knows it still needs a quality sign-off. They check the source information and confirm the sign-off with a colleague. Then they update the sequence before the team acts.",
        [
          "AI can help assemble information, while the planner’s knowledge of the process shapes the practical next step. If workers are expected to catch exceptions like this, the workflow should make that responsibility clear and give them room to learn from the checks. The ",
          {
            "text": "Team Coordinators Work Profile",
            "href": "/profiles/team-coordinators/"
          },
          " describes similar work involving hand-offs, decisions and delivery."
        ]
      ]
    },
    {
      "heading": "Set up a two-week practice loop",
      "paragraphs": [
        "Choose one repeated, low-risk task and an approved tool. Agree what the tool may do and what information it may use. Make clear which decisions and checks stay with a person.",
        "Run the trial for two weeks. Reserve 30 minutes of working time each week to review three to five permitted examples. Review them with a colleague or manager.",
        "Before the trial, choose one signal to follow:"
      ],
      "bullets": [
        "Count meaningful corrections made before an AI output is shared.",
        "Track missed hand-offs.",
        "Measure the time from starting the task to having an output ready. Include checking and rework."
      ]
    },
    {
      "paragraphs": [
        "Compare a few similar tasks from before and during the trial. If corrections rise or ownership is unclear, adjust the task or boundary. If the work improves, name the judgement that helped. Give people room to keep developing it.",
        [
          "Managers can build time, access and feedback into the learning plan. Where a condition is missing, ask for a small approved trial. Agree who will review the AI output. The site’s ",
          {
            "text": "guide to talking with staff about AI",
            "href": "/blog/how-employers-should-talk-about-ai/"
          },
          " can help structure that conversation. Keep the observations. The free ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " can help you connect the work you do with the value you add. Use what you’ve learnt to choose a practical next goal."
        ]
      ]
    },
    {
      "paragraphs": [
        [
          "For your own learning, start by ",
          {
            "text": "choosing a skill for a result you want to produce",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          ". The ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " can help you connect that result to your wider work and goals."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "PwC, Global Workforce Hopes and Fears Survey 2026",
      "url": "https://www.pwc.com/gx/en/1/issues/workforce/hopes-and-fears.html",
      "date": "29 September 2026"
    },
    {
      "title": "European Training Foundation et al., Changing landscape of skills in the age of AI",
      "url": "https://www.cedefop.europa.eu/en/publications/2243",
      "date": "24 September 2026"
    }
  ],
  "related": [
    "how-employers-should-talk-about-ai",
    "which-human-skills-become-more-valuable"
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Clarified the focus on practice time and linked to guidance on what to teach."
},

{
  "slug": "mckinsey-ai-jobs-career-transition-2026",
  profiles: ["relationship-workers", "analysts"],
  "title": "AI May Create New Jobs. Can You Reach Them?",
  "description": "McKinsey’s new workforce report raises a practical question: how can you assess AI’s impact on your work and use it to help build a route into a new role?",
  "category": "AI Job News and Current Affairs",
  "type": "News reflection",
  "date": "2026-09-30",
  "readTime": "4 min read",
  "heroImage": {
    "src": "/job-risk-reflection.webp",
    "alt": "A professional considering two possible paths",
    "width": 1594,
    "height": 987
  },
  "intro": "A forecast of new jobs can sound reassuring until you ask where those jobs are and what it would take to get one. McKinsey’s new US workforce report, published on 29 September 2026, puts that question in focus. My reading: a career option becomes useful when you can see a workable route into it.",
  "sections": [
    {
      "heading": "What the report says",
      "paragraphs": [
        [
          "In ",
          {
            "text": "Workforce in motion",
            "href": "https://www.mckinsey.com/mgi/our-research/Workforce-in-motion-Skills-and-pathways-to-future-jobs-in-the-United-States"
          },
          ", McKinsey estimates that roughly 11 million US workers may need to change occupations by 2035. Alternative assumptions put that figure at around six million to more than 16 million."
        ],
        "These are modelled possibilities, rather than observed job losses. The analysis combines AI and other automation with broader forces such as demographic change and infrastructure investment. It also models demand growing elsewhere in the economy.",
        "For a route between occupations, the report examines demand for the destination, overlap in skills, preservation of pay and the time needed to gain required credentials. That brings the discussion closer to the choices a person actually faces.",
        [
          "The figures refer to the US, but the challenge of helping people move as work changes matters across developed economies. McKinsey’s earlier ",
          {
            "text": "research on Europe",
            "href": "https://www.mckinsey.com/mgi/our-research/a-new-future-of-work-the-race-to-deploy-ai-and-raise-skills-in-europe-and-beyond/"
          },
          " also models substantial occupational transitions. I see a wider lesson here: look at how AI changes your work and how it could help you prepare for what comes next. The pace and opportunities will vary by country and employer."
        ]
      ]
    },
    {
      "heading": "My reading: use AI to help build the next role",
      "paragraphs": [
        "If AI is taking over part of your work, ask what that changes about the contribution people need from you. Then ask how the same technology could help you make that contribution. Combining AI with your knowledge of the work, judgement and relationships may open a route you would otherwise overlook.",
        ["Imagine a customer-support adviser in a team introducing an AI assistant for routine enquiries. Fewer straightforward cases reach her, while colleagues spend more time resolving exceptions and correcting poor handoffs. She knows the product and can recognise when a technically correct answer will still leave a customer confused. Her customer-facing work fits the ", {"text": "Relationship Workers", "href": "/profiles/relationship-workers/"}, " Work Profile."],
        ["With her manager’s agreement, she uses an approved AI tool to group anonymised escalations and suggest recurring failure patterns. She checks the original cases, talks to colleagues and tests revised handoff rules. Over a month, the team compares repeat contacts, missed escalations and total handling time, including her checking work. Investigating those patterns and testing changes develops the ", {"text": "Analysts", "href": "/profiles/analysts/"}, " part of her work profile mix."],
        "This hypothetical adviser is building evidence for a move into service-quality work: understanding customer problems, evaluating AI responses and improving the process. AI helps her examine more cases; her judgement guides what to change. The opportunity depends on whether her employer needs and supports that work. A successful trial would give her something concrete to discuss, rather than guarantee a new position.",
        "Employers can make these transitions more workable by giving staff time, access to approved tools and opportunities to learn on real assignments. Workers need a route into the changing work as well as encouragement to adapt."
      ]
    },
    {
      "heading": "Use ADAPTOR to plan your own transition",
      "paragraphs": [
        [
          "This is the kind of question the free ",
          {
            "text": "ADAPTOR framework",
            "href": "/framework/"
          },
          " is designed to help you work through: Profile → Personal SWOT → Goals → Action. It connects the AI impact on your current work with the contribution you could develop next."
        ],
        "Begin with your work profile mix. Which parts of your role involve routine production or enquiries? Where do you already contribute analysis, judgement or relationships? In the support example, routine contact is under pressure, while customer insight and service analysis offer a possible direction.",
        "Build your AI-Era SWOT around that change. Record one threat to demand for your current work, one strength you could carry forward, one way AI could enable a more useful contribution and one gap you would need to close. Use observations from your workplace to test each point.",
        "Turn the strongest opportunity into a small goal and an agreed trial. Name the result you want to improve, the human checks it needs and how you will judge progress. Then check whether a current vacancy or internal need values that contribution, including its pay, location, hours and any required qualification.",
        "You should leave with a possible direction, evidence to build and a date to discuss the result with someone who knows the work. A transition may begin by changing your contribution within the role you already have.",
        [
          "If you are still unsure how much demand for your current work is changing, ",
          {
            "text": "Will AI Replace My Job?",
            "href": "/blog/will-ai-replace-my-job/"
          },
          " helps you separate evidence from assumptions."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "McKinsey Global Institute, Workforce in motion: Skills and pathways to future jobs in the United States",
      "url": "https://www.mckinsey.com/mgi/our-research/Workforce-in-motion-Skills-and-pathways-to-future-jobs-in-the-United-States",
      "date": "29 September 2026"
    },
    {
      "title": "McKinsey Global Institute, A new future of work: The race to deploy AI and raise skills in Europe and beyond",
      "url": "https://www.mckinsey.com/mgi/our-research/a-new-future-of-work-the-race-to-deploy-ai-and-raise-skills-in-europe-and-beyond/",
      "date": "21 May 2024"
    }
  ],
  "related": [
    "will-ai-replace-my-job",
    "how-ai-is-changing-everyday-work"
  ]
},

  {
    slug: 'how-ai-is-changing-everyday-work',
  profiles: [],
    title: 'How AI Is Changing Everyday Work: A 20-Minute Task Audit',
    description: 'Worried about AI and your job? Map one weekly task, check what is changing, and decide what to watch next.',
    category: 'AI and Workplace Change',
    type: 'Knowledge / Advice',
    date: '2026-09-27',
    readTime: '4 min read',
    heroImage: { src: '/everyday-work-audit.webp', alt: 'A professional mapping a work process beside a laptop', width: 1594, height: 986 },
    intro: 'If you are wondering what AI means for your job, pick one piece of work you do every week. Which steps are changing? Has anyone changed what they expect from you? You can get closer to an answer in 20 minutes than you can by reading another prediction about your profession.',
    sections: [
      {
        heading: 'Look at the work behind the job title',
        paragraphs: [
          'A project coordinator might collect updates, resolve conflicting dates, write a summary and chase a decision. AI can help with the summary. The coordinator still has to find out whether colleagues now handle the other steps themselves and who resolves a clash when dates slip.',
          ['That distinction runs through the ', { text: 'Team Coordinators walkthrough', href: '/profiles/team-coordinators/' }, '. Research from the ILO and OECD points to broad changes in tasks and working conditions. Your own workflow will show which parts are changing around you.'],
        ],
      },
      {
        heading: 'Try this 20-minute audit',
        paragraphs: [
          'Choose a recurring piece of work that someone relies on: perhaps a customer reply, a report or a weekly update. Take a page of notes.',
        ],
        bullets: [
          'First 5 minutes: Write what the work is for and who uses it. For a weekly update: “The team lead can see what needs a decision.”',
          'Next 10 minutes: List the steps from request to result. Include gathering information, drafting, checking, handling exceptions and following up. Mark which steps are already changing at work, and what you have actually seen.',
          'Last 5 minutes: Circle one step worth investigating. Could a tool speed it up? Could a colleague do it themselves? Who would then check the result or handle the awkward cases?',
        ],
      },
      {
        heading: 'Check whether the change helps',
        paragraphs: [
          'If your workplace permits it, try an approved AI tool on the circled step. Compare a few similar pieces of work before and after. Count the whole job: preparation, checking, corrections and hand-offs. Ask the person receiving it whether the result is useful. Keep confidential or personal data out of unapproved tools.',
          'If you cannot run a test, ask that person what they now need from the work. Watch whether requests or responsibilities shift. Those observations count too.',
        ],
      },
      {
        heading: 'Watch for a month, then decide',
        paragraphs: [
          'Over the next month, notice whether people still ask for the work, whether they do more of it themselves, and who now catches errors or makes decisions. Time saved in one step may not change the value of the whole role; an ILO review found that reported time savings do not necessarily translate into higher measured output, earnings or employment.',
          'Then write down three things: what changed, what you still need to find out, and one sensible next move. You might improve your quality check, discuss a new expectation with your manager, or stop using a tool that creates more rework than it saves.',
          [
            'Keep your notes. The next time the workflow changes, you will have something concrete to compare. To turn that snapshot into a wider plan, use the ',
            { text: 'ADAPTOR framework guide', href: '/framework/' },
            '. If you are worried about demand for your whole role, ',
            { text: 'Will AI Replace My Job?', href: '/blog/will-ai-replace-my-job/' },
            ' takes that question further.',
          ],
        ],
      },
    ],
    sources: [
      { title: 'ILO, Generative AI and Jobs: A Refined Global Index of Occupational Exposure', url: 'https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure', date: '20 May 2025' },
      { title: 'OECD, Artificial intelligence, job quality and inclusiveness', url: 'https://www.oecd.org/en/publications/oecd-employment-outlook-2023_08785bba-en/full-report/artificial-intelligence-job-quality-and-inclusiveness_a713d0ad.html', date: '2023' },
      { title: 'ILO, The impact of GenAI on jobs, productivity and work organization: a review of the empirical evidence', url: 'https://www.ilo.org/publications/impact-genai-jobs-productivity-and-work-organization-review-empirical', date: '1 June 2026' },
    ],
    related: ['will-ai-replace-my-job', 'which-human-skills-become-more-valuable'],
  },
  {
  "slug": "will-ai-replace-my-job",
  "profiles": [],
  "title": "Will AI Replace My Job? Assess Your Work and Choose a Next Step",
  "description": "Assess how AI could affect demand for your work. Check tasks, self-service and workplace evidence, then choose a next step you can review.",
  "category": "Jobs and Careers in the AI Era",
  "type": "Coaching",
  "date": "2026-09-27",
  "readTime": "3 min read",
  "heroImage": {
    "src": "/job-risk-reflection.webp",
    "alt": "A professional considering two possible paths",
    "width": 1594,
    "height": 987
  },
  "intro": "AI can take over parts of a job and change how many people are needed to do the work. To assess what that means for you, look at which tasks are changing, whether people still need the result and what your employer or clients plan to do next.",
  "sections": [
    {
      "heading": "What are you paid to make happen?",
      "paragraphs": [
        "Write one sentence about the result of your work. Who relies on it, and what would they miss if you stopped doing it? A job description may list dozens of tasks; the result tells you why those tasks exist.",
        "Now ask which parts a colleague, manager or customer might do for themselves with AI. Could the same work be covered by fewer people? Where would they still need your judgement, help with exceptions or accountability? What evidence do you have?",
        [
          "If that is hard to picture, try the ",
          {
            "text": "20-minute task audit",
            "href": "/blog/how-ai-is-changing-everyday-work/"
          },
          " on one real piece of work. The ",
          {
            "text": "seven Work Profiles",
            "href": "/profiles/"
          },
          " can then help you recognise the other kinds of work inside your role."
        ]
      ]
    },
    {
      "table": {
        "caption": "What to look for in your own tasks",
        "columns": [
          "What is changing",
          "Example",
          "What to check next"
        ],
        "rows": [
          [
            "People can do it themselves",
            "Colleagues can get a standard report without asking you.",
            "Look for changes in the number and type of requests."
          ],
          [
            "AI gives you a first pass",
            "A tool drafts the weekly update from notes.",
            "Check whether the time saved survives corrections and follow-up."
          ],
          [
            "Someone still owns the decision",
            "A customer case falls outside the usual rules.",
            "Find out who handles the exception and what judgement they need."
          ]
        ]
      }
    },
    {
      "heading": "What has actually changed?",
      "paragraphs": [
        "Make two short lists. Under “I have seen”, put specific changes: fewer requests, a new tool in regular use, different expectations, or work moving to someone else. Under “I am assuming”, put the conclusions you have drawn from those changes.",
        [
          "Consider another explanation for each signal. A quiet month might reflect budget pressure or seasonality. A faster draft may leave the checking work untouched. The ",
          {
            "text": "ILO’s 2025 task-exposure research",
            "href": "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure"
          },
          " identifies transformation of jobs as the most likely broad effect of generative AI. Your employer’s plans still need a conversation closer to home."
        ]
      ]
    },
    {
      "heading": "Which question could someone help you answer?",
      "paragraphs": [
        "Choose the assumption that matters most. You might ask a manager: “As this work changes, which results will you still need from my role?” A freelancer might ask a client which work they now handle themselves and where they still want support. Pick someone close enough to the work to give you a useful answer."
      ]
    },
    {
      "heading": "Use the answer to choose your next move",
      "paragraphs": [
        "Once you have checked, which of these comes closest to your situation?"
      ],
      "bullets": [
        "People still need the result, but the work is changing. Ask which contribution matters most now. Choose one way to improve or show that contribution, and agree how you will judge it in a month.",
        "You cannot yet tell what will happen to demand. Name the missing fact and who can clarify it. Set a date for that conversation. Meanwhile, note the results you have delivered and identify one adjacent role or client need worth exploring.",
        "Requests are falling, work is being reassigned, or your role is formally at risk. Check whether the shift is temporary. If a restructure is proposed, get its scope, timetable and available support. Begin looking at internal and external options now; the pressure may have several causes."
      ]
    },
    {
      "paragraphs": [
        [
          "If your next move is to develop a capability, the guide to ",
          {
            "text": "choosing an AI skill for your work or next role",
            "href": "/blog/which-ai-skill-learn-next-role/"
          },
          " helps you choose something useful to practise. Start from the contribution you want to make."
        ]
      ]
    },
    {
      "heading": "Write a conclusion you can revisit",
      "paragraphs": [
        "Complete this sentence: “Based on ___, my role currently looks [in demand but changing / uncertain / under pressure]. I will ___ by ___, and I will reassess if ___.” This gives you a working answer to the question you started with—and a way to update it when the facts change.",
        [
          "To build a fuller plan, use the ",
          {
            "text": "ADAPTOR framework guide",
            "href": "/framework/"
          },
          " to connect your work profile and personal SWOT to goals and action. ",
          {
            "text": "Aisha’s example",
            "href": "/examples/aisha/"
          },
          " shows how one person made her less visible judgement easier to recognise."
        ]
      ]
    }
  ],
  "sources": [
    {
      "title": "ILO, Generative AI and Jobs: A Refined Global Index of Occupational Exposure",
      "url": "https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure",
      "date": "20 May 2025"
    }
  ],
  "related": [
    "how-ai-is-changing-everyday-work",
    "which-human-skills-become-more-valuable"
  ],
  "updatedDate": "2026-12-04",
  "updateNote": "Added examples of what to check as tasks change and links for deciding what to do next."
},
  {
    slug: 'microsoft-2026-job-cuts-ai-question',
  profiles: [],
    title: 'Microsoft’s 2026 Job Cuts and the New Demand for Human Work',
    description: 'Microsoft announced 4,800 role cuts and a plan to place 6,000 experts with AI customers. My reading: roles can disappear while demand for human work shifts.',
    category: 'AI Job News and Current Affairs',
    type: 'News reflection',
    date: '2026-09-27',
    updatedDate: '2026-12-04',
    updateNote: 'Added a link to help readers apply the lesson to their own career path.',
    readTime: '4 min read',
    heroImage: { src: '/microsoft-workforce-news.webp', alt: 'Two professionals discussing a blank page at work', width: 1594, height: 987 },
    intro: 'In the first week of July 2026, Microsoft announced plans to put 6,000 experts alongside customers building AI systems. Four days later, it said it was eliminating around 4,800 roles. I read those announcements as a sign of demand moving: some roles lose their place while new work still needs people.',
    sections: [
      {
        heading: 'What to look for in your own work',
        callout: true,
        paragraphs: [['Where your employer is investing and where your role is heading can change at different speeds. ', { text: 'Check whether your career path still fits the work you want to grow into', href: '/blog/ai-job-change-career-progression/' }, '.']],
      },
      {
        heading: 'The two announcements',
        paragraphs: [
          'On 2 July, Microsoft said it would invest $2.5 billion in a new Frontier Company business. Its plan is to embed 6,000 industry and engineering experts with customers to design, deploy and improve AI systems. The announcement describes the work Microsoft wants to expand; it does not say all 6,000 people will be new hires.',
          'On 6 July, the company announced cuts of around 4,800 roles, mostly in Commercial and Xbox. Microsoft said those roles were not being directly replaced by AI. In the same message, it said AI is automating some daily tasks and changing how work is organised.',
        ],
      },
      {
        heading: 'My reading: a role can go while human value remains',
        paragraphs: [
          'AI can make parts of a job cheaper or easier to do. Employers may then need fewer people in an old role, even as they need people for different work.',
          'Microsoft has not attributed these particular cuts to AI replacing staff. Taken together, the announcements suggest a shift in emphasis: fewer roles in some parts of the business and more investment in industry expertise, engineering and helping customers make AI useful.',
          'A role reflects what an employer needs at a particular moment. People bring knowledge, judgement, relationships and the ability to learn beyond that role. The practical question is where those qualities may meet demand next.',
          'Losing a role is real and painful. Nobody can assume that the people affected can simply move into the new positions. My point is that we should look early at where demand is growing, then work out how our experience could contribute there. Waiting to defend the old bundle of tasks may leave us fewer options.',
        ],
      },
      {
        heading: 'Follow the demand in your own workplace',
        paragraphs: [
          'Ask yourself three things: Which parts of my work are becoming easier to automate or self-serve? Where is my employer or client investing more attention and money? Which part of my experience could help with that new work?',
          ['The ', { text: 'Digital Builders', href: '/profiles/digital-builders/' }, ' and ', { text: 'Professional Advisors', href: '/profiles/professional-advisors/' }, ' walkthroughs explore two kinds of work in the new customer-facing effort. For your own position, ', { text: 'Will AI Replace My Job?', href: '/blog/will-ai-replace-my-job/' }, ' helps you examine demand and evidence.'],
        ],
      },
    ],
    sources: [
      { title: 'Microsoft, The latest in our company transformation', url: 'https://blogs.microsoft.com/blog/2026/07/06/the-latest-in-our-company-transformation/', date: '6 July 2026' },
      { title: 'Microsoft, Microsoft Frontier Company: AI engineering that amplifies and protects your intelligence', url: 'https://blogs.microsoft.com/blog/2026/07/02/microsoft-frontier-company-ai-engineering-that-amplifies-and-protects-your-intelligence/', date: '2 July 2026' },
    ],
    related: ['will-ai-replace-my-job', 'how-ai-is-changing-everyday-work'],
  },
  {
    slug: 'which-human-skills-become-more-valuable',
  profiles: ["analysts"],
    title: 'Which Human Skills Become More Valuable as AI Spreads?',
    description: 'Which human skills become more valuable with AI? A practical example shows how question-framing, evidence-checking and collaboration turn AI output into useful work.',
    category: 'Human Value, Skills and Leadership',
    type: 'Opinion',
    date: '2026-09-27',
    readTime: '3 min read',
    heroImage: { src: '/human-skills-value.webp', alt: 'Three colleagues weighing a decision together around a table', width: 1594, height: 986 },
    intro: 'When people ask which human skills will matter as AI spreads, I think about the whole piece of work: the question, the tool, the checks and the decision. AI will keep improving. Which skills help us use it to get a better result?',
    sections: [
      {
        heading: 'Think about the whole piece of work',
        paragraphs: [
          'Imagine a service analyst trying to understand a rise in customer complaints. Using an approved AI tool and anonymised messages, she groups the complaints and gets a draft summary. It suggests that late deliveries are the main problem.',
          'She checks a sample of the original messages and speaks to the service team. The deliveries are often on time; customers are frustrated because updates arrive too late. She proposes a clearer update, then watches whether repeat contacts fall over the next month.',
          'AI helped her get through the messages. Asking the right question, checking the evidence and listening to colleagues helped her solve the right problem. The value came from how she put those skills and the tool together.',
          ['The ', { text: 'Analysts walkthrough', href: '/profiles/analysts/' }, ' follows the same kind of work from a SWOT finding to a goal and a first action.'],
        ],
      },
      {
        heading: 'The skills I would develop',
        paragraphs: [
          'I would learn enough about AI to know what to ask of it and where it tends to go wrong. Alongside that, I would practise framing problems, testing evidence, understanding the people affected and following through on a decision. These skills become more useful together.',
          'That fits the direction of current research. The World Economic Forum’s 2025 employer survey expects technology skills to grow fastest while also naming analytical thinking and leadership as important. A June 2026 OECD brief points to growing importance for using and interpreting data. These are broad signals; the useful skills in your role will depend on the work around you.',
          'AI will improve at some of the checking and conversation too. I expect the work to change again. Learn how to direct, assess and apply the tools, and keep watching where your judgement improves the result.',
        ],
      },
      {
        heading: 'Try this on your own work',
        paragraphs: [
          'Choose a recurring piece of work. Where could an approved AI tool help? What would you need to check or learn from other people before acting on its output? Name one result you could measure—fewer corrections, a faster decision or better customer feedback. Try it, and see whether the whole piece of work improves.',
          ['If you need a starting point, use the ', { text: '20-minute task audit', href: '/blog/how-ai-is-changing-everyday-work/' }, '. The free ', { text: 'ADAPTOR framework', href: '/framework/' }, ' can then help you turn what you learn into a personal SWOT and next steps.'],
        ],
      },
    ],
    sources: [
      { title: 'World Economic Forum, Future of Jobs Report 2025: Skills outlook', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/', date: '7 January 2025' },
      { title: 'OECD, AI and skills: What we know so far', url: 'https://www.oecd.org/en/publications/ai-and-skills_f843b352-en/full-report.html', date: '5 June 2026' },
    ],
    related: ['how-ai-is-changing-everyday-work', 'will-ai-replace-my-job'],
  },
  {
    slug: 'how-employers-should-talk-about-ai',
  profiles: ["team-coordinators"],
    title: 'How Should Employers Talk to Staff About AI?',
    description: 'Introducing AI at work? Use a before–during–after communication plan for a small pilot, including staff questions, feedback and a clear decision point.',
    category: 'AI Policy, Risk and Workplace Culture',
    type: 'Knowledge / Advice',
    date: '2026-09-27',
    readTime: '4 min read',
    heroImage: { src: '/employers-ai-conversation.webp', alt: 'Colleagues having a two-way discussion beside a blank whiteboard', width: 1594, height: 986 },
    intro: 'If you announce an AI pilot with a promise of “greater efficiency”, staff may hear a question you have not answered: what happens to our work? A useful conversation starts with the specific change you are testing. It continues while people try it, and it ends with a decision they can understand.',
    sections: [
      {
        heading: 'Before: explain the pilot in plain terms',
        paragraphs: [
          ["Imagine a support team testing an approved tool that drafts replies to routine customer queries. Tell staff which queries are included, who checks the drafts, what information the tool can use, and how long the pilot will run. Say what you will measure: response time, corrections, customer feedback and the team’s workload. For ", {"text": "Team Coordinators", "href": "/profiles/team-coordinators/"}, ", setting responsibilities and acting on staff feedback are central parts of leading this change."],
          'Be equally clear about decisions. Has a staffing change been proposed, or is the pilot only testing a workflow? Say what is true today and when you will revisit it. Do not promise that roles will never change. If a change affecting roles is already on the table, discuss it openly through the appropriate employee and representative channels.',
          'Acas advises employers to discuss AI early with staff and representatives. Its consultation guidance also stresses that the issue should be clearly defined and raised before a final decision is made.',
        ],
      },
      {
        heading: 'During: make it safe to question the result',
        paragraphs: [
          'The people handling awkward queries will spot failures a project plan misses. Ask them where the tool helps, where it creates rework and which customers may be poorly served. Give them a named person to contact and a regular check-in. Record the questions and say what you changed in response.',
          ['The ', { text: 'Relationship Workers walkthrough', href: '/profiles/relationship-workers/' }, ' examines what happens when routine contact moves to self-service. ', { text: 'David’s example', href: '/examples/david/' }, ' shows the service leader’s view of chatbot handoffs and complex cases.'],
          'Train staff on the approved tool and its data boundaries before asking them to use it. Keep a person responsible for each outgoing reply. If staff raise concerns about accuracy, privacy or workload, pause that part of the pilot until someone has checked the issue.',
        ],
      },
      {
        heading: 'After: show what you learned',
        paragraphs: [
          'At the agreed review date, share the results—including the corrections and the extra checking time. Ask staff three questions: Do you understand what will change next? Do you know who owns errors? Did your feedback affect the decision? Compare their answers with what you heard at the start.',
          'Then say whether you will continue, change or stop the pilot, why, and when you will review it again. That closes the loop. Silence after a pilot invites people to fill the gap themselves.',
          ['If you need to map the work before announcing a pilot, the ', { text: '20-minute task audit', href: '/blog/how-ai-is-changing-everyday-work/' }, ' is a starting point. For the skills staff can develop alongside AI, read ', { text: 'Which Human Skills Become More Valuable as AI Spreads?', href: '/blog/which-human-skills-become-more-valuable/' }, '.'],
        ],
      },
    ],
    sources: [
      { title: 'Acas, One third of employers think AI will increase productivity', url: 'https://www.acas.org.uk/one-third-of-employers-think-ai-will-increase-productivity', date: '15 May 2025' },
      { title: 'Acas, What to consult on', url: 'https://www.acas.org.uk/consulting-employees/when-to-hold-a-consultation', date: 'updated 10 August 2026' },
    ],
    related: ['which-human-skills-become-more-valuable', 'how-ai-is-changing-everyday-work'],
  },
];

export function getProfile(slug: string) { return profiles.find((profile) => profile.slug === slug); }
export function getArticle(slug: string) { return articles.find((article) => article.slug === slug); }
export function getCategory(slug: string) { return categories.find((category) => category.slug === slug); }
export function formatDate(date: string) { return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${date}T12:00:00Z`)); }

export function getArticlesForProfile(slug: ProfileSlug) {
  return articles.filter((article) => article.profiles.includes(slug))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}
