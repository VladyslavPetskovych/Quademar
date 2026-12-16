import { getRoomBySlug } from '../../rooms'
import { localizeRoom } from '../i18n/localizeRoom'
import { CHRISTMAS_OG_IMAGE_PATH, CHRISTMAS_SEO } from '../config/christmas'
import { GOLF_OG_IMAGE_PATH } from '../config/site'
import { getRoomSeoCopy, roomOgImagePath, SUITES_OG_IMAGE_PATH } from './roomMeta'

const META_DESC_MAX = 158

function truncateMetaDescription(text, max = META_DESC_MAX) {
  const s = (text || '').replace(/\s+/g, ' ').trim()
  if (s.length <= max) return s
  const cut = s.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  const head = lastSpace > max * 0.55 ? cut.slice(0, lastSpace) : cut
  return `${head.trimEnd()}…`
}

/**
 * Page-specific `<title>`, meta description, keywords, and optional room hero image path.
 */
export function resolvePageSeo(pathname, locale, t) {
  const path = pathname.replace(/\/+$/, '') || '/'
  let title = t('seo.titleDefault')
  let description = t('seo.description')
  let keywords = t('seo.keywords')
  let ogImagePath = null
  let pageKind = 'default'
  /** Set only by pages that exist in one fixed language, whatever the visitor's locale. */
  let pageLocale = null

  if (path === '/contacts') {
    title = t('seo.titleContacts')
    description = t('seo.descriptionContacts')
  } else if (path === '/suites-rooms') {
    title = t('seo.titleSuites')
    description = t('seo.descriptionSuites')
    keywords = t('seo.keywordsSuites')
    ogImagePath = SUITES_OG_IMAGE_PATH
    pageKind = 'suitesListing'
  } else if (path.startsWith('/suites-rooms/')) {
    const slug = path.slice('/suites-rooms/'.length).split('/')[0]
    const room = slug ? getRoomBySlug(slug) : null
    const seoCopy = slug ? getRoomSeoCopy(slug, locale) : null

    if (room) {
      const localized = localizeRoom(room, locale)
      title = seoCopy?.title ?? `${localized.title} — Hotel Guardamar`
      const fromSeo = seoCopy?.description ? truncateMetaDescription(seoCopy.description) : ''
      const fromRoom = truncateMetaDescription(localized.description || '')
      description = fromSeo || fromRoom || t('seo.descriptionSuites')
      keywords = seoCopy?.keywords ?? t('seo.keywordsSuites')
      // Stable, crawler-cacheable per-room social image (see scripts/generate-og-images.mjs).
      ogImagePath = roomOgImagePath(slug)
      pageKind = 'roomDetail'
    }
  } else if (path === '/restaurant-bar') {
    title = t('seo.titleRestaurant')
    description = t('seo.descriptionRestaurant')
  } else if (path === '/spa') {
    title = t('seo.titleSpa')
    description = t('seo.descriptionSpa')
  } else if (path === '/moments/guardamar') {
    title = t('seo.titleGuardamar')
    description = t('seo.descriptionGuardamar')
    keywords = t('seo.keywordsGuardamar')
  } else if (path === '/moments/golf') {
    title = t('seo.titleGolf')
    description = t('seo.descriptionGolf')
    keywords = t('seo.keywordsGolf')
    ogImagePath = GOLF_OG_IMAGE_PATH
  } else if (path === '/christmas') {
    ;({ title, description, keywords } = CHRISTMAS_SEO)
    ogImagePath = CHRISTMAS_OG_IMAGE_PATH
    pageLocale = 'uk'
  } else if (path === '/moments') {
    title = t('seo.titleMoments')
    description = t('seo.descriptionMoments')
  } else if (path === '/rules') {
    title = t('seo.titleRules')
    description = t('seo.descriptionRules')
  } else if (path === '/menu') {
    title = t('seo.titleMenu')
    description = t('seo.descriptionMenu')
  } else if (path === '/terms') {
    title = t('seo.titleTerms')
    description = t('seo.descriptionTerms')
  } else if (path === '/privacy') {
    title = t('seo.titlePrivacy')
    description = t('seo.descriptionPrivacy')
  }

  return {
    title,
    description,
    keywords,
    path,
    ogImagePath,
    pageKind,
    pageLocale,
    roomSlug: pageKind === 'roomDetail' ? path.slice('/suites-rooms/'.length).split('/')[0] : null,
  }
}
