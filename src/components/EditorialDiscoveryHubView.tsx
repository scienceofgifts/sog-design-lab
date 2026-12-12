import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  HeartHandshake,
  Info,
  Sparkles,
  Tag,
  Users,
  Wallet,
} from 'lucide-react';
import {
  EnrichedEditorialHub,
  RECIPIENT_TAXONOMY_META,
} from '../cms/contentRepository';
import { hubCopy } from '../utils/permanentGiftHubs';
import { CategoryIcon } from './CategoryIcon';
import { PhotoImage } from './ObjectIllustrations';
import { ProductCard } from './ProductCard';
import { resolveResponsiveImageRef } from '../utils/responsiveImageManifest.server';
import {
  resolveArticlePublicPath,
  resolveGiftGuidePublicPath,
} from '../routing/publicRoutes';

export interface EditorialDiscoveryHubViewProps {
  enrichedHub: EnrichedEditorialHub;
  curatedProductCards?: React.ReactNode;
}

const relationshipDescriptions: Record<string, string> = {
  dad: 'Start with a hobby he spends time on or something he uses regularly.',
  mom: 'Think about something she enjoys or has mentioned wanting to try.',
  husband: 'Consider an interest you share or something he has been meaning to replace.',
  wife: 'Consider an interest you share or something she has been meaning to replace.',
  boyfriend: 'Use a favorite activity or a plan you have made together as a starting point.',
  girlfriend: 'Use a favorite activity or a plan you have made together as a starting point.',
  brother: 'Look for a gift that fits what he does for fun these days.',
  sister: 'Look for a gift that fits what she does for fun these days.',
  grandpa: 'Think about what he enjoys doing and what would be easy for him to use.',
  grandma: 'Think about what she enjoys doing and what would be easy for her to use.',
  'male-friends': 'Start with something you enjoy together or an interest he has shared with you.',
  'female-friends': 'Start with something you enjoy together or an interest she has shared with you.',
};

const occasionDescriptions: Record<string, string> = {
  birthday: 'Pick something that fits an interest or a plan they are looking forward to.',
  holidays: 'Consider what they would use after the holidays and allow time for delivery.',
  anniversary: 'Think about something you enjoy together or a memory you both value.',
  housewarming: 'Check what they already have and how much space they have in their new home.',
  'thank-you': 'Choose a small gift that suits the person you want to thank.',
  'just-because': 'Pick something that reminded you of them or that they have mentioned liking.',
};

export const EditorialDiscoveryHubView: React.FC<
  EditorialDiscoveryHubViewProps
> = ({
  enrichedHub,
  curatedProductCards,
}) => {
  const {
    hub,
    relationships,
    interests,
    budgets,
    occasions,
    leadFeaturedGuide,
    supportingFeaturedGuides,
    allCuratedGuides,
    curatedProducts,
    relatedArticles,
    recipientArchives,
    companionHub,
  } = enrichedHub;

  const isHimHub = hub.slug === 'gifts-for-men' || hub.slug === 'gifts-for-him';
  const seasonalOccasionCallouts = isHimHub
    ? [
        {
          label: 'Father’s Day & Parent Milestones',
          note: 'Think about what he has been doing lately and what he would use regularly.',
          href: '/gift-guides/recipients/parent/',
          finderHref: '/gift-finder/?recipient=parent',
        },
        {
          label: 'Valentine’s Day & Romantic Milestones',
          note: 'Choose something that fits an interest you share or recalls a moment you both remember.',
          href: '/gift-guides/occasions/anniversary/',
          finderHref: '/gift-finder/?recipient=partner&occasion=anniversary',
        },
        {
          label: 'Graduations, Promotions & Retirement',
          note: 'Consider what would be useful in the next stage of their life or help mark the occasion.',
          href: '/gift-guides/occasions/birthday/',
          finderHref: '/gift-finder/?occasion=birthday&minPrice=50',
        },
      ]
    : [
        {
          label: 'Mother’s Day & Family Celebrations',
          note: 'Think about a routine she looks forward to or a family memory you share.',
          href: '/gift-guides/recipients/parent/',
          finderHref: '/gift-finder/?recipient=parent',
        },
        {
          label: 'Valentine’s Day & Anniversaries',
          note: 'A shared interest or a meaningful memory can give you a place to start.',
          href: '/gift-guides/occasions/anniversary/',
          finderHref: '/gift-finder/?recipient=partner&occasion=anniversary',
        },
        {
          label: 'Graduations, New Homes & Milestones',
          note: 'For a new home or a milestone, check what they need and what space they have for it.',
          href: '/gift-guides/occasions/housewarming/',
          finderHref: '/gift-finder/?occasion=housewarming',
        },
      ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-24 text-[#24282B]">
      {/* =====================================================================
          1. EDITORIAL HERO SECTION
         ===================================================================== */}
      <header className="border-b border-[#E3E1DB] bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1360px] px-4 pt-6 sm:px-6 lg:px-8">
          {/* Top Breadcrumb & Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E1DB] pb-3.5 text-xs text-[#636A6F]">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-medium"
            >
              <a
                href="/"
                className="text-[#636A6F] transition-colors hover:text-[#28537D]"
              >
                Home
              </a>
              <span aria-hidden="true" className="text-[#C5C1B8]">
                /
              </span>
              <a
                href="/gift-guides/"
                className="text-[#636A6F] transition-colors hover:text-[#28537D]"
              >
                Gift Guides
              </a>
              <span aria-hidden="true" className="text-[#C5C1B8]">
                /
              </span>
              <span
                aria-current="page"
                className="font-semibold text-[#24282B]"
              >
                {hubCopy(hub.title ?? '')}
              </span>
            </nav>

            <div className="theme-metadata flex flex-wrap items-center gap-2 text-xs text-[#636A6F] tabular-nums">
              <span className="font-medium text-[#24282B]">
                Gift Guide
              </span>
              <span aria-hidden="true">·</span>
              <span>{relationships.length} relationships</span>
              {allCuratedGuides.length > 0 && <>
              <span aria-hidden="true">·</span>
              <span>
                {allCuratedGuides.length}{' '}
                {allCuratedGuides.length === 1 ? 'curated guide' : 'curated guides'}
              </span></>}
            </div>
          </div>

          {/* Editorial Masthead & Optional Hero Image Composition */}
          <div className="grid grid-cols-1 items-center gap-8 py-6 sm:py-8 lg:grid-cols-12 lg:gap-10 lg:py-9">
            <div className={hub.heroImage ? 'lg:col-span-7' : 'lg:col-span-10'}>
              <p className="theme-kicker text-xs font-semibold uppercase tracking-widest text-[#28537D]">
                {hub.editorialKicker ?? `Science of Gifts · ${hubCopy(hub.title ?? '')}`}
              </p>
              <h1 className="theme-page-title mt-2 font-serif font-semibold tracking-tight text-[#24282B]">
                {hubCopy(hub.title ?? '')}
              </h1>
              <p className="theme-intro-text mt-3 max-w-2xl text-[#24282B]">
                {hubCopy(hub.subtitle ?? '')}
              </p>

              {hub.editorialLeadParagraphs &&
                hub.editorialLeadParagraphs.length > 0 && (
                  <div className="mt-4 max-w-2xl space-y-3 text-sm leading-relaxed text-[#636A6F] sm:text-base">
                    {hub.editorialLeadParagraphs.map((paragraph, idx) => (
                      <p key={idx} className="theme-body-text">
                        {hubCopy(paragraph)}
                      </p>
                    ))}
                  </div>
                )}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={hub.finderCta?.primaryHref ?? '/gift-finder/'}
                  className="theme-btn-primary theme-button-text inline-flex items-center gap-2 rounded-lg bg-[#1B3D5F] px-5 py-3 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#28537D]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {hub.finderCta?.primaryLabel ?? 'Open the Gift Finder'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href="#browse-by-relationship"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3E1DB] bg-[#FFFFFF] px-4 py-3 text-xs font-semibold text-[#24282B] transition-colors hover:border-[#28537D] hover:text-[#28537D]"
                >
                  <span>Browse by Relationship</span>
                </a>

                {companionHub && (
                  <a
                    href={companionHub.routePath}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#28537D] hover:text-[#1B3D5F] hover:underline"
                  >
                    <span>Explore {hubCopy(companionHub.title ?? '')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {hub.heroImage && (
              <figure className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#E3E1DB] bg-[#F6F4EF]">
                  <PhotoImage
                    image={resolveResponsiveImageRef(hub.heroImage.url)}
                    src={hub.heroImage.url}
                    alt={hub.heroImage.alt}
                    preset="hero-landscape"
                    aspectRatio="16:10"
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                {hub.heroImage.caption && (
                  <figcaption className="theme-caption mt-2.5 text-xs leading-relaxed text-[#636A6F]">
                    {hubCopy(hub.heroImage.caption ?? '')}
                  </figcaption>
                )}
              </figure>
            )}
          </div>

          {/* Quick Jump Section Navigation */}
          <nav
            aria-label={`${hubCopy(hub.title ?? '')} hub sections`}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E3E1DB] py-3.5 text-xs font-medium text-[#636A6F]"
          >
            <span className="font-semibold text-[#24282B]">Jump to:</span>
            <a
              href="#browse-by-relationship"
              className="hover:text-[#28537D] hover:underline underline-offset-4"
            >
              By Relationship ({relationships.length})
            </a>
            {interests.length > 0 && (
              <a
                href="#browse-by-interest"
                className="hover:text-[#28537D] hover:underline underline-offset-4"
              >
                By Interest ({interests.length})
              </a>
            )}
            {budgets.length > 0 && (
              <a
                href="#browse-by-budget"
                className="hover:text-[#28537D] hover:underline underline-offset-4"
              >
                By Budget ({budgets.length})
              </a>
            )}
            {occasions.length > 0 && (
              <a
                href="#browse-by-occasion"
                className="hover:text-[#28537D] hover:underline underline-offset-4"
              >
                By Occasion ({occasions.length})
              </a>
            )}
            {allCuratedGuides.length > 0 && (
              <a
                href="#featured-gift-guides"
                className="hover:text-[#28537D] hover:underline underline-offset-4"
              >
                Featured Guides ({allCuratedGuides.length})
              </a>
            )}
            {curatedProducts.length > 0 && (
              <a
                href="#featured-individual-gifts"
                className="hover:text-[#28537D] hover:underline underline-offset-4"
              >
                Curated Gifts ({curatedProducts.length})
              </a>
            )}
            <a
              href="#editorial-buying-advice"
              className="hover:text-[#28537D] hover:underline underline-offset-4"
            >
              Buying Advice
            </a>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[1360px] space-y-20 px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        {/* ===================================================================
            2. BROWSE BY RELATIONSHIP
           =================================================================== */}
        <section
          id="browse-by-relationship"
          aria-labelledby="heading-hub-relationships"
          className="scroll-mt-24"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3E1DB] pb-4">
            <div>
              <p className="theme-kicker inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#28537D]">
                <Users className="h-3.5 w-3.5" />
                <span>Who You’re Shopping For</span>
              </p>
              <h2
                id="heading-hub-relationships"
                className="theme-section-heading mt-1 font-serif text-2xl font-semibold text-[#24282B] sm:text-3xl"
              >
                Browse by Relationship
              </h2>
              <p className="theme-body-sm mt-1.5 max-w-2xl text-[#636A6F]">
                Choose a relationship to see tailored ideas in Gift Finder or browse the broader recipient archive.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relationships.map((rel) => {
              const {
                pathway,
                iconKey,
                archiveHref,
                giftFinderHref,
                matchingGuideCount,
                matchingProductCount,
              } = rel;
              const taxonomyLabel = pathway.recipientFilter
                ? RECIPIENT_TAXONOMY_META[pathway.recipientFilter]?.label ??
                  pathway.recipientFilter
                : pathway.label;

              return (
                <article
                  key={pathway.id}
                  id={`relationship-${pathway.relationshipSlug}`}
                  className="sog-directory-card flex flex-col justify-between rounded-2xl border border-[#E3E1DB] bg-[#FFFFFF] p-6 transition-colors hover:border-[#C5C1B8]"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <CategoryIcon iconKey={iconKey} />
                      <div className="min-w-0">
                        <h3 className="theme-subsection-heading font-serif text-lg font-semibold text-[#24282B]">
                          <a
                            href={giftFinderHref}
                            className="hover:text-[#28537D] hover:underline"
                          >
                            {hubCopy(pathway.label ?? '')}
                          </a>
                        </h3>
                        <div className="theme-metadata mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-[#636A6F] tabular-nums">
                          {matchingProductCount !== undefined && <span>
                            {matchingProductCount}{' '}
                            {matchingProductCount === 1
                              ? 'catalog find'
                              : 'catalog finds'}
                          </span>}
                        </div>
                      </div>
                    </div>

                    <p className="theme-body-sm mt-3.5 text-[#24282B]">
                      {relationshipDescriptions[pathway.relationshipSlug] ?? hubCopy(pathway.description ?? '')}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E1DB] pt-3.5 text-xs">
                    <a
                      href={giftFinderHref}
                      className="theme-link inline-flex items-center gap-1 font-semibold text-[#1B3D5F] hover:text-[#28537D] hover:underline"
                    >
                      <span>
                        Filter {pathway.shortLabel ?? pathway.label} gifts
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={archiveHref}
                      className="theme-link text-[#636A6F] hover:text-[#28537D] hover:underline"
                    >
                      {taxonomyLabel} archive{matchingGuideCount > 0 ? ` (${matchingGuideCount} ${matchingGuideCount === 1 ? 'guide' : 'guides'})` : ''}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            3. BROWSE BY INTEREST
           =================================================================== */}
        {interests.length > 0 && (
          <section
            id="browse-by-interest"
            aria-labelledby="heading-hub-interests"
            className="scroll-mt-24 border-t border-[#E3E1DB] pt-14"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="theme-kicker inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#28537D]">
                  <Tag className="h-3.5 w-3.5" />
                  <span>Hobbies & Everyday Interests</span>
                </p>
                <h2
                  id="heading-hub-interests"
                  className="theme-section-heading mt-1 font-serif text-2xl font-semibold text-[#24282B] sm:text-3xl"
                >
                  Browse by Interest
                </h2>
                <p className="theme-body-sm mt-1.5 max-w-2xl text-[#636A6F]">
                  Start with something they enjoy and explore gifts and guides for that interest.
                </p>
              </div>
              <a
                href="/gift-guides/#browse-by-interest"
                className="theme-link inline-flex items-center gap-1 text-xs font-semibold text-[#28537D] hover:text-[#1B3D5F] hover:underline"
              >
                <span>All interest archives</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {interests.map((item) => {
                const previewImage = item.matchingProducts.flatMap(product => product.images)
                  .find(photo => photo.url && !photo.isSampleAsset);
                return (
                  <article
                    key={item.slug}
                    className="sog-directory-card flex flex-col justify-between rounded-2xl border border-[#E3E1DB] bg-[#FFFFFF] p-5 transition-colors hover:border-[#C5C1B8]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <CategoryIcon iconKey={item.iconKey} />
                          <div>
                            <h3 className="theme-info-heading font-serif text-base font-semibold text-[#24282B]">
                              <a
                                href={item.archiveHref}
                                className="hover:text-[#28537D] hover:underline"
                              >
                                {hubCopy(item.label ?? '')}
                              </a>
                            </h3>
                            <div className="theme-metadata mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-[#636A6F] tabular-nums">
                              {item.matchingGuides.length > 0 && <><span>
                                {item.matchingGuides.length}{' '}
                                {item.matchingGuides.length === 1
                                  ? 'guide'
                                  : 'guides'}
                              </span>
                              <span aria-hidden="true">·</span></>}
                              <span>
                                {item.productCount}{' '}
                                {item.productCount === 1 ? 'find' : 'finds'}
                              </span>
                            </div>
                          </div>
                        </div>

                        {previewImage && (
                          <a
                            href={item.archiveHref}
                            aria-label={`Explore ${hubCopy(item.label ?? '')} gifts`}
                            className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E3E1DB] bg-[#F6F4EF]"
                          >
                            <PhotoImage
                              image={previewImage}
                              src={previewImage.url}
                              alt={previewImage.alt}
                              preset="thumbnail-sm"
                              sizes="48px"
                              aspectRatio="1:1"
                              className="h-full w-full object-cover"
                            />
                          </a>
                        )}
                      </div>

                      <p className="theme-body-sm mt-3 text-xs leading-relaxed text-[#636A6F]">
                        {item.label === 'Slow Mornings' ? 'Gifts that fit a slower start to the day.' : hubCopy(item.description ?? '')}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E1DB] pt-3 text-xs">
                      <a
                        href={item.archiveHref}
                        className="theme-link inline-flex items-center gap-1 font-semibold text-[#1B3D5F] hover:text-[#28537D] hover:underline"
                      >
                        <span>View archive</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={item.finderHref}
                        className="theme-link text-[#636A6F] hover:text-[#28537D] hover:underline"
                      >
                        Filter in Finder
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ===================================================================
            4. BROWSE BY BUDGET
           =================================================================== */}
        {budgets.length > 0 && (
          <section
            id="browse-by-budget"
            aria-labelledby="heading-hub-budgets"
            className="scroll-mt-24 border-t border-[#E3E1DB] pt-14"
          >
            <div>
              <p className="theme-kicker inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#28537D]">
                <Wallet className="h-3.5 w-3.5" />
                <span>Price Ranges</span>
              </p>
              <h2
                id="heading-hub-budgets"
                className="theme-section-heading mt-1 font-serif text-2xl font-semibold text-[#24282B] sm:text-3xl"
              >
                Browse by Budget
              </h2>
              <p className="theme-body-sm mt-1.5 max-w-2xl text-[#636A6F]">
                Start with what you want to spend. Each link opens Gift Finder with that price range applied.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {budgets.map((item) => {
                const {
                  bracket,
                  matchingProductCount,
                  featuredGuide,
                } = item;

                return (
                  <article
                    key={bracket.id}
                    className="sog-directory-card flex flex-col justify-between rounded-2xl border border-[#E3E1DB] bg-[#FFFFFF] p-6 transition-colors hover:border-[#28537D]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="theme-kicker text-xs font-semibold text-[#28537D]">
                          {hubCopy(bracket.priceRangeLabel ?? '')}
                        </span>
                        {matchingProductCount > 0 && (
                          <span className="rounded-md border border-[#C6E4D6] bg-[#E5F3EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B3D5F] tabular-nums">
                            {matchingProductCount}{' '}
                            {matchingProductCount === 1
                              ? 'gift with a listed price'
                              : 'gifts with listed prices'}
                          </span>
                        )}
                      </div>

                      <h3 className="theme-subsection-heading mt-2 font-serif text-xl font-semibold text-[#24282B]">
                        <a
                          href={bracket.giftFinderHref}
                          className="hover:text-[#28537D] hover:underline"
                        >
                          {hubCopy(bracket.label ?? '')}
                        </a>
                      </h3>

                      <p className="theme-body-sm mt-2 text-xs leading-relaxed text-[#636A6F]">
                        {hubCopy(bracket.description ?? '')}
                      </p>

                      {featuredGuide && (
                        <div className="mt-4 rounded-xl border border-[#E3E1DB] bg-[#FAF9F6] p-3 text-xs">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#636A6F]">
                            Dedicated Editorial Guide
                          </div>
                          <a
                            href={resolveGiftGuidePublicPath(featuredGuide.guide)}
                            className="theme-link mt-1 block font-semibold text-[#28537D] hover:text-[#1B3D5F] hover:underline"
                          >
                            {hubCopy(featuredGuide.guide.title ?? '')} →
                          </a>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 border-t border-[#E3E1DB] pt-3.5 text-xs">
                      <a
                        href={bracket.giftFinderHref}
                        className="theme-link inline-flex items-center justify-between w-full font-semibold text-[#1B3D5F] hover:text-[#28537D] hover:underline"
                      >
                        <span>Filter {hubCopy(bracket.label ?? '')} in Gift Finder</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ===================================================================
            5. BROWSE BY OCCASION
           =================================================================== */}
        {occasions.length > 0 && (
          <section
            id="browse-by-occasion"
            aria-labelledby="heading-hub-occasions"
            className="scroll-mt-24 border-t border-[#E3E1DB] pt-14"
          >
            <div>
              <p className="theme-kicker inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#28537D]">
                <HeartHandshake className="h-3.5 w-3.5" />
                <span>Celebrations, Holidays & Milestones</span>
              </p>
              <h2
                id="heading-hub-occasions"
                className="theme-section-heading mt-1 font-serif text-2xl font-semibold text-[#24282B] sm:text-3xl"
              >
                Browse by Occasion
              </h2>
              <p className="theme-body-sm mt-1.5 max-w-2xl text-[#636A6F]">
                Consider the occasion and how well you know the recipient. Check what they might need or enjoy before choosing.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {occasions.map((item) => (
                <article
                  key={item.occasion}
                  className="sog-directory-card flex flex-col justify-between rounded-2xl border border-[#E3E1DB] bg-[#FFFFFF] p-5 sm:p-6"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <CategoryIcon iconKey={item.iconKey} />
                      <div>
                        <h3 className="theme-subsection-heading font-serif text-lg font-semibold text-[#24282B]">
                          <a
                            href={item.archiveHref}
                            className="hover:text-[#28537D] hover:underline"
                          >
                            {hubCopy(item.label ?? '')}
                          </a>
                        </h3>
                        <div className="theme-metadata mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-[#636A6F] tabular-nums">
                          {item.matchingGuides.length > 0 && <><span>
                            {item.matchingGuides.length}{' '}
                            {item.matchingGuides.length === 1
                              ? 'guide'
                              : 'guides'}
                          </span>
                          <span aria-hidden="true">·</span></>}
                          <span>{item.productCount} eligible gifts</span>
                        </div>
                      </div>
                    </div>

                    <p className="theme-body-sm mt-3 text-[#636A6F]">
                      {occasionDescriptions[item.occasion] ?? hubCopy(item.description ?? '')}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E1DB] pt-3.5 text-xs">
                    <a
                      href={item.archiveHref}
                      className="theme-link inline-flex items-center gap-1 font-semibold text-[#1B3D5F] hover:text-[#28537D] hover:underline"
                    >
                      <span>View {hubCopy(item.label ?? '')} archive</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={item.finderHref}
                      className="theme-link text-[#636A6F] hover:text-[#28537D] hover:underline"
                    >
                      Filter in Gift Finder
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Seasonal & Milestone Guidance Callout */}
            <div className="mt-6 rounded-2xl border border-[#E3E1DB] bg-[#F6F4EF] p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#28537D]">
                Seasonal & Milestone Shortcuts
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {seasonalOccasionCallouts.map((item) => (
                  <div
                    key={hubCopy(item.label ?? '')}
                    className="flex flex-col justify-between rounded-xl border border-[#E3E1DB] bg-[#FFFFFF] p-4"
                  >
                    <div>
                      <h3 className="font-serif text-base font-semibold text-[#24282B]">
                        {hubCopy(item.label ?? '')}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#636A6F]">
                        {hubCopy(item.note ?? '')}
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-[#E3E1DB] pt-2.5 text-xs">
                      <a
                        href={item.href}
                        className="font-semibold text-[#1B3D5F] hover:text-[#28537D] hover:underline"
                      >
                        Editorial archive →
                      </a>
                      <a
                        href={item.finderHref}
                        className="text-[#636A6F] hover:text-[#28537D] hover:underline"
                      >
                        Filter gifts
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ===================================================================
            6. FEATURED EDITORIAL GIFT GUIDES
           =================================================================== */}
        {leadFeaturedGuide && (
          <section
            id="featured-gift-guides"
            aria-labelledby="heading-hub-featured-guides"
            className="scroll-mt-24 border-t border-[#E3E1DB] pt-14"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3E1DB] pb-4">
              <div>
                <p className="theme-kicker text-xs font-semibold uppercase tracking-widest text-[#28537D]">
                  Gift Guides
                </p>
                <h2
                  id="heading-hub-featured-guides"
                  className="theme-section-heading mt-1 font-serif text-2xl font-semibold text-[#24282B] sm:text-3xl"
                >
                  Featured Gift Guides for {isHimHub ? 'Him' : 'Her'}
                </h2>
                <p className="theme-body-sm mt-1.5 max-w-2xl text-[#636A6F]">
                  Compare gift ideas, prices, and practical details in these guides.
                </p>
              </div>
              <a
                href="/gift-guides/"
                className="theme-link inline-flex items-center gap-1 text-xs font-semibold text-[#28537D] hover:text-[#1B3D5F] hover:underline"
              >
                <span>Browse all {allCuratedGuides.length} guides</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div
              className={`mt-8 grid grid-cols-1 gap-8 ${
                supportingFeaturedGuides.length > 0 ? 'lg:grid-cols-12' : ''
              }`}
            >
              {/* Primary Lead Guide Spread */}
              <article
                className={`overflow-hidden rounded-3xl border border-[#E3E1DB] bg-[#FFFFFF] ${
                  supportingFeaturedGuides.length > 0 ? 'lg:col-span-8' : ''
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <a
                      href={resolveGiftGuidePublicPath(leadFeaturedGuide.guide)}
                      className="group block h-full min-h-[280px] w-full overflow-hidden bg-[#F6F4EF]"
                    >
                      <PhotoImage
                        image={resolveResponsiveImageRef(leadFeaturedGuide.guide.heroImageUrl)}
                        src={leadFeaturedGuide.guide.heroImageUrl}
                        alt={leadFeaturedGuide.guide.heroImageAlt}
                        preset="feature-landscape"
                        aspectRatio="16:10"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </a>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="theme-kicker font-semibold text-[#28537D]">
                          {leadFeaturedGuide.guide.category}
                        </span>
                        <span aria-hidden="true" className="text-[#C5C1B8]">
                          ·
                        </span>
                        <span className="theme-metadata text-[#636A6F] tabular-nums">
                          {leadFeaturedGuide.totalRecommendationsCount} picks (
                          {leadFeaturedGuide.priceRangeSummary})
                        </span>
                      </div>

                      <h3 className="theme-product-title-featured mt-3 font-serif text-2xl font-semibold leading-snug text-[#24282B] sm:text-3xl">
                        <a
                          href={resolveGiftGuidePublicPath(leadFeaturedGuide.guide)}
                          className="transition-colors hover:text-[#28537D]"
                        >
                          {hubCopy(leadFeaturedGuide.guide.title ?? '')}
                        </a>
                      </h3>

                      <p className="theme-body-text mt-3 text-[#24282B]">
                        {hubCopy(leadFeaturedGuide.guide.subtitle ?? '')}
                      </p>

                      {leadFeaturedGuide.guide.curationSummary && (
                        <p className="theme-caption mt-3 rounded-xl border border-[#C6E4D6] bg-[#E5F3EC]/65 px-4 py-3 text-xs leading-relaxed text-[#24282B]">
                          <strong className="font-semibold text-[#1B3D5F]">
                            What this guide covers:
                          </strong>{' '}
                          {hubCopy(leadFeaturedGuide.guide.curationSummary ?? '')}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 border-t border-[#E3E1DB] pt-5">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="theme-metadata flex flex-wrap items-center gap-3 text-xs text-[#636A6F]">
                          {leadFeaturedGuide.author && (
                            <span className="font-medium text-[#24282B]">
                              By {leadFeaturedGuide.author.name}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Calendar className="h-3.5 w-3.5 text-[#28537D]" />
                            Updated {leadFeaturedGuide.guide.updatedAt}
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="h-3.5 w-3.5 text-[#28537D]" />
                            {leadFeaturedGuide.guide.readTimeMinutes} min read
                          </span>
                        </div>

                        <a
                          href={resolveGiftGuidePublicPath(leadFeaturedGuide.guide)}
                          className="theme-btn-primary theme-button-text inline-flex items-center gap-2 rounded-lg bg-[#1B3D5F] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#28537D]"
                        >
                          <span>Read Gift Guide</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Supporting Featured Guides */}
              {supportingFeaturedGuides.length > 0 && (
                <div className="space-y-6 lg:col-span-4">
                  {supportingFeaturedGuides.map((item) => (
                    <article
                      key={item.guide.id}
                      className="flex h-full flex-col justify-between rounded-2xl border border-[#E3E1DB] bg-[#FFFFFF] p-6"
                    >
                      <div>
                        <a
                          href={resolveGiftGuidePublicPath(item.guide)}
                          className="group block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F6F4EF]"
                        >
                          <PhotoImage
                            image={resolveResponsiveImageRef(item.guide.heroImageUrl)}
                            src={item.guide.heroImageUrl}
                            alt={item.guide.heroImageAlt}
                            preset="card-landscape"
                            aspectRatio="16:10"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </a>
                        <div className="mt-4 flex items-center gap-2 text-xs">
                          <span className="theme-kicker font-semibold text-[#28537D]">
                            {item.guide.category}
                          </span>
                          <span aria-hidden="true" className="text-[#C5C1B8]">
                            ·
                          </span>
                          <span className="theme-metadata text-[#636A6F] tabular-nums">
                            {item.totalRecommendationsCount} picks ·{' '}
                            {item.priceRangeSummary}
                          </span>
                        </div>
                        <h3 className="theme-subsection-heading mt-1.5 font-serif text-xl font-semibold text-[#24282B]">
                          <a
                            href={resolveGiftGuidePublicPath(item.guide)}
                            className="hover:text-[#28537D] hover:underline"
                          >
                            {hubCopy(item.guide.title ?? '')}
                          </a>
                        </h3>
                        <p className="theme-body-sm mt-2 text-[#636A6F]">
                          {hubCopy(item.guide.subtitle ?? '')}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#E3E1DB] pt-3 text-xs">
                        <span className="text-[#636A6F] tabular-nums">
                          {item.guide.readTimeMinutes} min read
                        </span>
                        <a
                          href={resolveGiftGuidePublicPath(item.guide)}
                          className="theme-link inline-flex items-center gap-1 font-semibold text-[#28537D] hover:text-[#1B3D5F] hover:underline"
                        >
                          <span>Explore guide</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ===================================================================
            7. FEATURED INDIVIDUAL GIFTS (Curated vs. Catalog Matches)
           =================================================================== */}
        {curatedProducts.length > 0 && (
          <section
            id="featured-individual-gifts"
            aria-labelledby="heading-hub-curated-products"
            className="scroll-mt-24 border-t border-[#E3E1DB] pt-14"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3E1DB] pb-4">
              <div>
                <p className="theme-kicker inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#28537D]">
                  <Award className="h-3.5 w-3.5" />
                  <span>Hand-Picked Objects & Provenance</span>
                </p>
                <h2
                  id="heading-hub-curated-products"
                  className="theme-section-heading mt-1 font-serif text-2xl font-semibold text-[#24282B] sm:text-3xl"
                >
                  Featured Individual Gifts
                </h2>
                <p className="theme-body-sm mt-1.5 max-w-2xl text-[#636A6F]">
                  See individual gift ideas and who might enjoy them.
                </p>
              </div>
              <a
                href="/gift-finder/"
                className="theme-link inline-flex items-center gap-1 text-xs font-semibold text-[#28537D] hover:text-[#1B3D5F] hover:underline"
              >
                <span>Compare & filter all gifts</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {curatedProductCards ?? curatedProducts.map((pick) => {
                const { product, selection } = pick;
                const isEditorialSelection =
                  selection.selectionSource === 'editorial-curation';

                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant="surface"
                    awardNote={
                      isEditorialSelection
                        ? 'Editor’s Selection'
                        : 'Catalog Match'
                    }
                  />
                );
              })}
            </div>
          </section>
        )}

        {/* ===================================================================
            8. HELP ME FIND THE RIGHT GIFT (Gift Finder Bridge Section)
           =================================================================== */}
        <section
          id="help-me-find-a-gift"
          aria-labelledby="heading-hub-finder-cta"
          className="scroll-mt-24 rounded-3xl border border-[#C6E4D6] bg-gradient-to-br from-[#E5F3EC]/85 via-[#FAF9F6] to-[#EBF3FE]/75 p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="theme-kicker inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#28537D]">
                <Compass className="h-3.5 w-3.5" />
                <span>
                  {hub.finderCta?.kicker ?? 'Interactive Gift Discovery'}
                </span>
              </p>
              <h2
                id="heading-hub-finder-cta"
                className="theme-section-heading mt-2 font-serif text-2xl font-semibold text-[#24282B] sm:text-3xl"
              >
                {hub.finderCta?.heading ?? 'Narrow Down Your Gift Ideas'}
              </h2>
              <p className="theme-body-text mt-3 max-w-2xl text-[#24282B]">
                {hub.finderCta?.body ??
                  'Describe who you are shopping for, what they like, and what you want to spend.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={hub.finderCta?.primaryHref ?? '/gift-finder/'}
                  className="theme-btn-primary theme-button-text inline-flex items-center gap-2 rounded-lg bg-[#1B3D5F] px-5 py-3 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#28537D]"
                >
                  <span>
                    {hub.finderCta?.primaryLabel ?? 'Open the Gift Finder'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>

                {hub.finderCta?.secondaryHref && (
                  <a
                    href={hub.finderCta.secondaryHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#1B3D5F]/25 bg-[#FFFFFF] px-4 py-3 text-xs font-semibold text-[#1B3D5F] transition-colors hover:border-[#28537D] hover:text-[#28537D]"
                  >
                    <span>{hubCopy(hub.finderCta.secondaryLabel ?? '')}</span>
                  </a>
                )}
              </div>
            </div>

            {hub.finderCta?.presetLinks &&
              hub.finderCta.presetLinks.length > 0 && (
                <div className="rounded-2xl border border-[#E3E1DB] bg-[#FFFFFF] p-6 lg:col-span-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#28537D]">
                    One-Click Pre-Filtered Searches
                  </div>
                  <p className="mt-1 text-xs text-[#636A6F]">
                    Open the Gift Finder with popular combinations already selected:
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {hub.finderCta.presetLinks.map((preset) => (
                      <li key={preset.href}>
                        <a
                          href={preset.href}
                          className="flex items-center justify-between rounded-xl border border-[#E3E1DB] bg-[#FAF9F6] px-4 py-2.5 text-xs font-semibold text-[#24282B] transition-colors hover:border-[#28537D] hover:text-[#28537D]"
                        >
                          <span>{hubCopy(preset.label)}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#28537D]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        </section>

        {/* ===================================================================
            9. EDITORIAL BUYING ADVICE
           =================================================================== */}
        <section
          id="editorial-buying-advice"
          aria-labelledby="heading-hub-buying-advice"
          className="scroll-mt-24 border-t border-[#E3E1DB] pt-14"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="theme-kicker inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#28537D]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Buying Advice</span>
              </p>
              <h2
                id="heading-hub-buying-advice"
                className="theme-section-heading mt-1 font-serif text-2xl font-semibold text-[#24282B] sm:text-3xl"
              >
                How to Choose a Thoughtful Gift for {isHimHub ? 'Him' : 'Her'}
              </h2>
              <p className="theme-body-sm mt-1.5 max-w-2xl text-[#636A6F]">
                Use these checks to narrow your choices before you buy.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {hub.buyingAdvice.map((tip, index) => (
              <article
                key={tip.id}
                className="rounded-2xl border border-[#E3E1DB] bg-[#FFFFFF] p-6 sm:p-7"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-[#28537D]">
                  Principle 0{index + 1}
                </div>
                <h3 className="theme-subsection-heading mt-1.5 font-serif text-xl font-semibold text-[#24282B]">
                  {hubCopy(tip.heading ?? '')}
                </h3>
                <p className="theme-body-text mt-2.5 text-sm leading-relaxed text-[#24282B]">
                  {hubCopy(tip.body ?? '')}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ===================================================================
            10. RELATED EDITORIAL CONTENT (Stories, Archives & Companion Hub)
           =================================================================== */}
        <section
          id="related-editorial-content"
          aria-labelledby="heading-hub-related-editorial"
          className="scroll-mt-24 border-t border-[#E3E1DB] pt-14"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="theme-kicker text-xs font-semibold uppercase tracking-widest text-[#28537D]">
                Further Reading
              </p>
              <h2
                id="heading-hub-related-editorial"
                className="theme-section-heading mt-1 font-serif text-2xl font-semibold text-[#24282B] sm:text-3xl"
              >
                Stories & Gift Collections
              </h2>
              <p className="theme-body-sm mt-1.5 max-w-2xl text-[#636A6F]">
                Read about choosing gifts, understanding preferences, and navigating gift etiquette.
              </p>
            </div>
            <a
              href="/articles/"
              className="theme-link inline-flex items-center gap-1 text-xs font-semibold text-[#28537D] hover:text-[#1B3D5F] hover:underline"
            >
              <span>All Stories</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {relatedArticles.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedArticles.map((item) => {
                const { article, author, readTimeMinutes, citationCount } = item;
                return (
                  <article
                    key={article.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E3E1DB] bg-[#FFFFFF] p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="theme-kicker font-semibold text-[#28537D]">
                          {article.category}
                        </span>
                        <span aria-hidden="true" className="text-[#C5C1B8]">
                          ·
                        </span>
                        <span className="theme-metadata text-[#636A6F] tabular-nums">
                          {readTimeMinutes} min read
                        </span>
                        {citationCount > 0 && (
                          <>
                            <span aria-hidden="true" className="text-[#C5C1B8]">
                              ·
                            </span>
                            <span className="theme-metadata text-[#636A6F] tabular-nums">
                              {citationCount} peer-reviewed{' '}
                              {citationCount === 1 ? 'study' : 'studies'}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="theme-subsection-heading mt-2 font-serif text-xl font-semibold text-[#24282B]">
                        <a
                          href={resolveArticlePublicPath(article)}
                          className="hover:text-[#28537D] hover:underline"
                        >
                          {hubCopy(article.title ?? '')}
                        </a>
                      </h3>

                      <p className="theme-body-sm mt-2 text-[#636A6F]">
                        {hubCopy(article.subtitle ?? '')}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E3E1DB] pt-3.5 text-xs">
                      <span className="text-[#636A6F]">
                        {author ? `By ${author.name}` : 'Science of Gifts Editorial'}
                      </span>
                      <a
                        href={resolveArticlePublicPath(article)}
                        className="theme-link inline-flex items-center gap-1 font-semibold text-[#1B3D5F] hover:text-[#28537D] hover:underline"
                      >
                        <span>Read story</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Cross-Links to Recipient Archives, Interest Collections & Companion Hub */}
          <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-[#E3E1DB] bg-[#FFFFFF] p-6 lg:grid-cols-3">
            <div>
              <h3 className="font-serif text-base font-semibold text-[#24282B]">
                Recipient Archives
              </h3>
              <ul className="mt-3 space-y-2 text-xs">
                {recipientArchives.map((rec) => (
                  <li key={rec.slug}>
                    <a
                      href={rec.archiveHref}
                      className="inline-flex items-center gap-1.5 font-medium text-[#28537D] hover:text-[#1B3D5F] hover:underline"
                    >
                      <span>Gifts for {rec.label}</span>
                      <span className="text-[#636A6F] tabular-nums">
                        ({rec.productCount})
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-base font-semibold text-[#24282B]">
                Interest Collections
              </h3>
              <ul className="mt-3 space-y-2 text-xs">
                {interests.slice(0, 6).map((interest) => (
                  <li key={interest.slug}>
                    <a
                      href={interest.archiveHref}
                      className="inline-flex items-center gap-1.5 font-medium text-[#28537D] hover:text-[#1B3D5F] hover:underline"
                    >
                      <span>{interest.label} Gifts</span>
                      <span className="text-[#636A6F] tabular-nums">
                        ({interest.productCount})
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E3E1DB] bg-[#FAF9F6] p-5">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#28537D]">
                  More Gift Ideas
                </div>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#24282B]">
                  {companionHub ? companionHub.title : 'Explore All Gift Guides'}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#636A6F]">
                  {companionHub
                    ? companionHub.subtitle
                    : 'Browse gift guides by recipient, interest, or occasion.'}
                </p>
              </div>
              <div className="mt-4 pt-2">
                <a
                  href={companionHub ? companionHub.routePath : '/gift-guides/'}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3D5F] hover:text-[#28537D] hover:underline"
                >
                  <span>
                    {companionHub
                      ? `Visit ${hubCopy(companionHub.title ?? '')} (${companionHub.routePath})`
                      : 'Open Gift Guides Directory'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
