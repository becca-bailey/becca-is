/**
 * Master resume content, rendered by src/pages/resume.astro. Tailor copies for
 * specific jobs from here; this stays the full version.
 */

export interface Link {
	label: string;
	href: string;
}

export interface Bullet {
	text: string;
	links?: Link[];
}

export interface Job {
	title: string;
	org: string;
	place: string;
	dates: string;
	href?: string;
	bullets: Bullet[];
}

export interface Project {
	title: string;
	kind: string;
	dates: string;
	summary: string;
	href: string;
	image?: string;
	tools: string[];
	links: Link[];
}

export interface Appearance {
	title: string;
	href: string;
	kind: 'Talk' | 'Workshop' | 'Interview' | 'Podcast' | 'Article';
	venue: string;
	date: string;
	summary?: string;
}

export const resume = {
	name: 'Becca Bailey',
	headline: 'Software Engineer & Technical Educator',
	location: 'Seattle, WA',
	contact: [
		{ label: 'becca.is', href: 'https://becca.is' },
		{ label: 'hello@becca.is', href: 'mailto:hello@becca.is' },
		{ label: 'linkedin.com/in/beccamakesthings', href: 'https://linkedin.com/in/beccamakesthings' },
		{ label: 'github.com/becca-bailey', href: 'https://github.com/becca-bailey' },
	] as Link[],

	summary: [
		"I'm a software engineer with over a decade of experience in React, TypeScript, data visualization, design systems, and accessibility. I've worked as a consultant, an engineering manager, an open-source maintainer, and a startup CTO.",
		"Before I wrote software, I taught K–12 music and art. I still like helping people understand complicated things, in conference talks, technical writing and workshops, and while mentoring engineers. Lately I've been building AI-enabled products and using LLMs in research, with evaluation and human review built in.",
	],

	highlights: [
		{ stat: '10+ years', label: 'building for the web' },
		{ stat: 'React Conf', label: 'speaker, plus DevReach, Reactathon and more' },
		{ stat: 'Victory', label: 'open-source maintainer' },
		{ stat: 'CTO', label: 'and engineering manager' },
		{ stat: 'K–12', label: 'teacher before engineering' },
	],

	experience: [
		{
			title: 'CTO & Lead Engineer',
			org: 'Hive-ly',
			place: 'Remote',
			dates: 'Sep 2025 – Jan 2026',
			href: '/making-things/hive-ly',
			bullets: [
				{
					text: 'Led architecture and product development for a legal-tech platform that helps workers document problems at work and connect with attorneys.',
				},
				{
					text: 'Built the React and TypeScript frontend on Supabase, with authentication, deployment and monitoring.',
				},
				{
					text: 'Built AI workflows that turn legal documents and case notes into timelines and structured narratives, with guardrails and human review for accuracy.',
				},
				{
					text: 'Worked with legal advisors and advocates to turn ambiguous needs into product requirements.',
				},
				{
					text: 'Set engineering standards, observability and deployment processes for a small distributed team.',
				},
			],
		},
		{
			title: 'Senior Software Engineer II',
			org: 'Cisco (ThousandEyes)',
			place: 'Seattle, WA',
			dates: 'Apr 2023 – Apr 2025',
			bullets: [
				{
					text: 'Helped scale the UX Engineering platform team, which owned the shared design system and data visualization infrastructure for the ThousandEyes product.',
				},
				{
					text: 'Worked with designers and engineers to evolve the component library, setting standards for accessibility, consistency and performance.',
				},
				{
					text: 'Built systems and processes for tracking accessibility compliance across a large product, so teams could make it part of everyday work.',
				},
				{
					text: 'Modernized visualization components used to monitor large-scale network infrastructure.',
				},
				{
					text: 'Spoke about bringing charts into design systems at Seattle Design Systems.',
					links: [{ label: 'Talk', href: '/speaking-and-writing/design-systems-data-visualization-sds-2024' }],
				},
			],
		},
		{
			title: 'Engineering Manager / Senior Software Engineer',
			org: 'Formidable',
			place: 'Seattle, WA',
			dates: 'Nov 2019 – Jan 2023',
			bullets: [
				{
					text: 'Built web applications for clients using React, Next.js, TypeScript, Node.js, GraphQL and web components.',
				},
				{
					text: 'Improved Core Web Vitals and developer experience for a large e-commerce company.',
				},
				{ text: 'Managed and mentored teams of two to six engineers across client engagements.' },
				{ text: "Maintained Victory, Formidable's open-source charting library built with React and D3." },
				{
					text: 'Completed an open-source fellowship on chart performance with large datasets, and wrote it up as a two-part blog series.',
					links: [
						{ label: 'Part 1', href: '/speaking-and-writing/data-viz-main-thread' },
						{ label: 'Part 2', href: '/speaking-and-writing/adventures-victory-canvas' },
					],
				},
			],
		},
		{
			title: 'Software Engineer',
			org: 'The Mom Project',
			place: 'Chicago, IL',
			dates: 'May – Aug 2019',
			bullets: [
				{ text: 'Added features and fixed bugs in a Ruby on Rails and React codebase.' },
				{ text: "Wrote a JavaScript style guide to standardize the team's React code." },
			],
		},
		{
			title: 'Lead Software Crafter / Software Crafter',
			org: '8th Light',
			place: 'Chicago, IL',
			dates: 'Apr 2016 – Mar 2019',
			bullets: [
				{ text: 'Built full-stack applications for clients using React, Angular, Ruby and Java.' },
				{ text: 'Led a frontend team that built a React application and style guide for a staffing company.' },
				{
					text: 'Mentored engineers through the apprenticeship program and as a professional development manager.',
				},
				{
					text: 'Wrote about React patterns and state management for the 8th Light blog.',
					links: [{ label: 'Context API', href: '/speaking-and-writing/react-context-api-state-management' }],
				},
			],
		},
		{
			title: 'Music and Fine Arts Teacher',
			org: 'Schools and programs',
			place: 'Chicago, IL and Quetzaltenango, Guatemala',
			dates: '2011 – 2015',
			bullets: [
				{ text: 'Taught music, art and drama to K–12 students.' },
				{
					text: 'Wrote curriculum, ran workshops and adapted lessons for different learning styles.',
				},
			],
		},
	] as Job[],

	projects: [
		{
			title: 'The Closing Window',
			kind: 'Research & data storytelling',
			dates: '2026',
			summary:
				'A study of 3,130 knitting and crochet designers on how finding an audience has changed, built from the Ravelry API and Wayback Machine archives, with an interactive site.',
			href: '/making-things/closing-window',
			image: 'closing-window',
			tools: ['Python', 'pandas', 'Parquet', 'Astro'],
			links: [
				{ label: 'Interactive study', href: 'https://ravelry-study.netlify.app/' },
				{ label: 'Culture Study interview', href: 'https://www.patreon.com/CultureStudy/posts/has-creator-171996428' },
			],
		},
		{
			title: 'The Language of Work',
			kind: 'Data journalism',
			dates: '2024 – present',
			summary:
				'How tech careers pages talk to workers as the job market changes. A pipeline from archived HTML to embeddings and LLM classification, validated against a human-coded sample.',
			href: '/making-things/language-of-work',
			image: 'language-of-work',
			tools: ['Trafilatura', 'spaCy', 'scikit-learn', 'OpenAI embeddings', 'React', 'visx'],
			links: [
				{ label: 'LLM-as-a-judge write-up', href: '/speaking-and-writing/llm-as-a-judge-in-practice' },
				{ label: "Krippendorff's alpha write-up", href: '/speaking-and-writing/llm-coding-krippendorffs-alpha' },
			],
		},
		{
			title: 'Data Visualization Fellowship',
			kind: 'Open-source research',
			dates: '2021',
			summary:
				'Why big charts make the rest of an app slow. Prototypes in SVG, Canvas and OffscreenCanvas, and what they meant for Victory.',
			href: '/making-things/data-visualization-victory-main-thread',
			tools: ['React', 'D3', 'Canvas', 'Web Workers'],
			links: [{ label: 'Blog series', href: '/speaking-and-writing/data-viz-main-thread' }],
		},
	] as Project[],

	speaking: [
		{
			title: 'AI for Fiber Business Owners',
			href: '/workshops/ai-for-fiber-businesses',
			kind: 'Workshop',
			venue: 'Fiber Business Collective',
			date: 'Dec 2026',
			summary: 'Agentic AI basics, practical uses for small businesses, and keeping your work out of model training.',
		},
		{
			title: 'Has the Creator Window Closed?',
			href: 'https://www.patreon.com/CultureStudy/posts/has-creator-171996428',
			kind: 'Interview',
			venue: 'Culture Study',
			date: '2026',
			summary: 'With Anne Helen Petersen, on my research into how designers find an audience.',
		},
		{
			title: 'Design Systems for Data Visualization',
			href: '/speaking-and-writing/design-systems-data-visualization-sds-2024',
			kind: 'Talk',
			venue: 'Seattle Design Systems',
			date: 'Jun 2024',
			summary: 'Applying design system thinking to charts and complex visualizations.',
		},
		{
			title: 'Bouncing Back (But Not Back to Normal)',
			href: '/speaking-and-writing/bouncing-back-devreach-2022',
			kind: 'Talk',
			venue: 'DevReach, Boston',
			date: 'Oct 2022',
			summary: 'The social science of resilience, and what it means for tech teams during upheaval.',
		},
		{
			title: 'Konmari Your Code: Finding Joy in Refactoring',
			href: '/speaking-and-writing/konmari-your-code-reactathon-2020',
			kind: 'Talk',
			venue: 'Reactathon',
			date: 'Dec 2020',
			summary: 'When to refactor, and how behavior-driven tests make it safer.',
		},
		{
			title: 'The State of React State in 2019',
			href: '/speaking-and-writing/state-of-react-state-2019',
			kind: 'Talk',
			venue: 'React Conf, Las Vegas',
			date: 'Oct 2019',
			summary: 'The options and tradeoffs in React state management, for engineers at every level.',
		},
	] as Appearance[],

	writing: [
		{
			title: 'LLM-as-a-Judge in Practice',
			href: '/speaking-and-writing/llm-as-a-judge-in-practice',
			kind: 'Article',
			venue: 'LinkedIn',
			date: 'Jul 2026',
		},
		{
			title: "LLM Coding, Human Judgment, and Krippendorff's Alpha",
			href: '/speaking-and-writing/llm-coding-krippendorffs-alpha',
			kind: 'Article',
			venue: 'LinkedIn',
			date: 'Jul 2026',
		},
		{
			title: 'Data Visualizations and the Main Thread',
			href: '/speaking-and-writing/data-viz-main-thread',
			kind: 'Article',
			venue: 'Formidable Blog',
			date: 'Oct 2021',
		},
		{
			title: 'Calibrated Code Reviews',
			href: '/speaking-and-writing/calibrated-code-reviews',
			kind: 'Article',
			venue: 'Formidable Blog',
			date: 'Dec 2020',
		},
		{
			title: 'A New Approach to State Management with the React Context API',
			href: '/speaking-and-writing/react-context-api-state-management',
			kind: 'Article',
			venue: '8th Light',
			date: 'Nov 2018',
		},
	] as Appearance[],

	moreAppearances:
		'Also: Fullstack JS London (two talks, 2019), Chicago JS Camp, and guest spots on React Podcast and React Round Up.',

	skills: [
		{ group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Ruby', 'Java'] },
		{
			group: 'Frontend',
			items: ['React', 'Next.js', 'Astro', 'Vue.js', 'Design systems', 'Accessibility (WCAG)', 'Web performance'],
		},
		{ group: 'Data visualization', items: ['D3', 'visx', 'Victory', 'Canvas'] },
		{ group: 'Backend & data', items: ['Node.js', 'GraphQL', 'REST', 'PostgreSQL', 'Supabase', 'Serverless'] },
		{
			group: 'AI & LLMs',
			items: ['OpenAI and Anthropic APIs', 'Structured outputs', 'Embeddings', 'Evaluation & guardrails', 'spaCy', 'scikit-learn'],
		},
		{
			group: 'Teaching & communication',
			items: ['Technical writing', 'Public speaking', 'Workshops', 'Curriculum design', 'Mentoring'],
		},
	],

	education: [
		{ name: 'Dev Bootcamp', detail: '19-week full-stack web development program', place: 'Chicago, IL', dates: '2015 – 2016' },
		{
			name: 'Anderson University',
			detail: 'Bachelor of Music in Music Education, Honors Program',
			place: 'Anderson, IN',
			dates: '2006 – 2010',
		},
	],
};
