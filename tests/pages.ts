import { CATEGORIES } from '../data/services';

/** Every page of the site. */
export const PAGES = ['/', ...CATEGORIES.map((c) => '/' + c.slug), '/maintenance', '/repair-list', '/contact', '/about', '/privacy', '/terms'];
