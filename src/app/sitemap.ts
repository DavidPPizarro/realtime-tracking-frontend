import type { MetadataRoute } from 'next'
import { siteUrl } from '@/shared/config/site'
import { routes } from '@/shared/config/routes'

export default function sitemap(): MetadataRoute.Sitemap {
    return [{ url: siteUrl }, { url: `${siteUrl}${routes.newSession}` }]
}
