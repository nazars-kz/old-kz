/**
 * Industry tiles without a link of their own lead to the published industry page with the same icon
 * (Industries tiles of the platform pages, "Other industries" of the industry pages).
 */
import { getCollectionList } from '@/core/collections/loader';

import { pagePath } from '../navigation';
import type { TileItem } from './sections';

export async function linkIndustryTiles(
  tiles: readonly TileItem[],
  locale: string,
): Promise<TileItem[]> {
  const { items } = await getCollectionList('industries', locale);
  const listPath = pagePath('industries');
  const pages = new Map(
    items.flatMap((item) => (item.content.icon ? [[item.content.icon, item] as const] : [])),
  );
  return tiles.map((tile) => {
    const page = tile.icon && !tile.link?.href ? pages.get(tile.icon) : undefined;
    if (!page) return tile;
    return {
      ...tile,
      link: { label: page.content.title, href: `${listPath}/${page.slug}`, external: false },
    };
  });
}
