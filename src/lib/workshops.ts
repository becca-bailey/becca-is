/** Shared details for the AI for Fiber Business Owners workshop and its guides. */
const base = '/workshops/ai-for-fiber-businesses';

export const fiberWorkshop = {
	title: 'AI for Fiber Business Owners',
	subtitle: 'An introduction to artificial intelligence for people who make things by hand.',
	href: base,
	/** Bump when any of the materials change. */
	updated: new Date('2026-12-14'),
	companion: {
		title: 'Workshop companion',
		href: `${base}/companion`,
		pdf: `${base}/workshop-companion.pdf`,
	},
	downloads: {
		/** The 32-row invented November sales file the companion's exercise uses. */
		salesData: `${base}/november-sales.csv`,
		/** The three-row summary table from the guides. */
		salesSummary: `${base}/sales-summary.csv`,
	},
	guides: {
		beginners: {
			title: 'A beginner’s guide to AI for fiber business owners',
			href: `${base}/beginners-guide`,
			pdf: `${base}/beginners-guide-to-ai.pdf`,
			summary:
				'What counts as AI, what a chatbot is doing when it answers, and how to decide what you’re comfortable sharing. Includes a short exercise with invented sales data.',
		},
		crawlers: {
			title: 'AI crawlers, search, and protecting creative work',
			href: `${base}/ai-crawlers`,
			pdf: `${base}/ai-crawlers-and-creative-work.pdf`,
			summary:
				'How to let AI search find your patterns while asking companies to leave them out of training, what robots.txt can and can’t do, and where to get help.',
		},
	},
} as const;
