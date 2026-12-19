import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { isNavGroup, navItems } from '@/lib/nav';
import { cn, isNavActive } from '@/lib/utils';
import { navLinkVariants } from '@/lib/variants';

// The current page's underline, as navLinkVariants draws it for an active link.
const activeTrigger = 'text-text underline decoration-current decoration-2 hover:decoration-current';

/** Desktop header navigation. About opens a menu of its related pages. */
export default function MainNav({ pathname }: { pathname: string }) {
	return (
		<NavigationMenu aria-label="Main navigation" align="end">
			<NavigationMenuList className="gap-6">
				{navItems.map((entry) => {
					if (!isNavGroup(entry)) {
						const active = isNavActive(entry.href, pathname);
						return (
							<NavigationMenuItem key={entry.href}>
								<a
									href={entry.href}
									className={navLinkVariants({ context: 'header', active })}
									aria-current={active ? 'page' : undefined}
								>
									{entry.label}
								</a>
							</NavigationMenuItem>
						);
					}
					const groupActive = entry.items.some((item) => isNavActive(item.href, pathname));
					return (
						<NavigationMenuItem key={entry.label}>
							<NavigationMenuTrigger className={cn(groupActive && activeTrigger)}>{entry.label}</NavigationMenuTrigger>
							<NavigationMenuContent>
								<ul className="grid w-80 gap-1">
									{entry.items.map((item) => {
										const active = isNavActive(item.href, pathname);
										return (
											<li key={item.href}>
												<NavigationMenuLink href={item.href} active={active} aria-current={active ? 'page' : undefined}>
													<span className="font-medium text-text">{item.label}</span>
													{item.description && <span className="text-sm text-text-muted">{item.description}</span>}
												</NavigationMenuLink>
											</li>
										);
									})}
								</ul>
							</NavigationMenuContent>
						</NavigationMenuItem>
					);
				})}
			</NavigationMenuList>
		</NavigationMenu>
	);
}
