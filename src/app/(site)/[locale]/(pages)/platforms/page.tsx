import { createCollectionListRoute } from '@/core/collections/list-route';
import { PlatformsView } from '@/site/pages/platforms';

const route = createCollectionListRoute('platforms', 'platforms', PlatformsView);

export default route.Page;
export const generateMetadata = route.generateMetadata;
/** The query (`?page=`) decides the status code, so the list renders per request (data is cached). */
export const instant = false;
