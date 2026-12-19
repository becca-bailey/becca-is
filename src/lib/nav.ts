/** Site navigation, shared by the desktop menu and the mobile slide-out. */
export interface NavLinkItem {
	href: string;
	label: string;
	/** Shown under the label in a dropdown. */
	description?: string;
}

export interface NavGroup {
	label: string;
	items: NavLinkItem[];
}

export type NavEntry = NavLinkItem | NavGroup;

export const isNavGroup = (entry: NavEntry): entry is NavGroup => 'items' in entry;

export const navItems: NavEntry[] = [
	{ href: '/writing', label: 'Essays' },
	{ href: '/making-things', label: 'Projects' },
	{
		label: 'About',
		items: [
			{ href: '/about', label: 'About me', description: 'My background, and what I write and research' },
			{
				href: '/speaking-and-writing',
				label: 'Speaking & Technical Writing',
				description: 'Talks, workshops, podcasts and technical posts',
			},
			{ href: '/resume', label: 'Resume', description: 'My professional experience' },
		],
	},
	{ href: '/working', label: 'Work With Me' },
];
