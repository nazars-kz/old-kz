import { createCollectionListRoute } from '@/core/collections/list-route';
import { IndustriesView } from '@/site/pages/industries';

const route = createCollectionListRoute('industries', 'industries', IndustriesView);

export default route.Page;
export const generateMetadata = route.generateMetadata;
/** The query (`?page=`) decides the status code, so the list renders per request (data is cached). */
export const instant = false;
