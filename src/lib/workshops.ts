/** Shared details for the AI for Fiber Business Owners workshop and its guides. */
const base = '/workshops/ai-for-fiber-businesses';

export const fiberWorkshop = {
	title: 'AI for Fiber Business Owners',
	subtitle: 'An introduction to artificial intelligence for people who make things by hand.',
	href: base,
	/** Bump when any of the materials change. */
	updated: new Date('2026-12-15'),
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
				'What counts as AI, how a chatbot answers, and what you’re comfortable sharing. Includes a short sales exercise.',
		},
		crawlers: {
			title: 'AI crawlers, search, and protecting creative work',
			href: `${base}/ai-crawlers`,
			pdf: `${base}/ai-crawlers-and-creative-work.pdf`,
			summary:
				'Staying findable in AI search while opting out of training, and what robots.txt can and can’t do.',
		},
	},
} as const;
