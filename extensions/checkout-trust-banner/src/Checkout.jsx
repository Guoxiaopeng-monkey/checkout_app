import '@shopify/ui-extensions/preact';
import {render} from 'preact';
import {useState, useEffect} from 'preact/hooks';

export default async () => {
  render(<Extension />, document.body);
};

const AUTO_PLAY_INTERVAL_MS = 7000;
const STAR_SIZE_PX = 16;
const TRUST_ICON_SIZE_PX = 32;

/**
 * Icon URLs used by <s-image>.
 *
 * Source SVG files live in ./assets/ (colors already baked in: stars=#F2B440, trust icons=#F47C20).
 * Shopify does NOT host static assets bundled with extensions, so we must point to an external CDN.
 *
 * Steps to switch to your own Shopify Files hosting:
 *   1. In Shopify admin → Content → Files → upload all 8 SVGs from ./assets/
 *   2. Click each uploaded file, copy its `https://cdn.shopify.com/...` URL
 *   3. Replace the 8 URLs below
 *   4. Run `shopify app deploy`
 *
 * The current values use Iconify CDN (public, free, CORS-open) as a working fallback
 * so the extension renders correctly out of the box before you finish self-hosting.
 */
const ICON_URLS = {
  starFilled: 'https://api.iconify.design/mdi/star.svg?color=%23F2B440',
  starOutline: 'https://api.iconify.design/mdi/star-outline.svg?color=%23F2B440',
  lock: 'https://api.iconify.design/mdi/lock.svg?color=%23F47C20',
  shield: 'https://api.iconify.design/mdi/shield-check.svg?color=%23F47C20',
  truck: 'https://api.iconify.design/mdi/truck.svg?color=%23F47C20',
  creditcard: 'https://api.iconify.design/mdi/credit-card-outline.svg?color=%23F47C20',
  return: 'https://api.iconify.design/mdi/arrow-u-left-top.svg?color=%23F47C20',
  support: 'https://api.iconify.design/mdi/headset.svg?color=%23F47C20',
};

function getStarUrl(filled) {
  return filled ? ICON_URLS.starFilled : ICON_URLS.starOutline;
}

function getTrustIconUrl(name) {
  return ICON_URLS[name] || ICON_URLS.lock;
}

function StarRating({rating}) {
  return (
    <s-stack direction="inline" gap="none" alignItems="center">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= rating;
        return (
          <s-box key={star} inlineSize={`${STAR_SIZE_PX}px`}>
            <s-image
              src={getStarUrl(filled)}
              alt={filled ? 'filled star' : 'empty star'}
              inlineSize="fill"
              aspectRatio="1/1"
              loading="eager"
            />
          </s-box>
        );
      })}
    </s-stack>
  );
}

function TrustIcon({iconName, text}) {
  return (
    <s-stack gap="small" alignItems="center">
      <s-box inlineSize={`${TRUST_ICON_SIZE_PX}px`}>
        <s-image
          src={getTrustIconUrl(iconName)}
          alt={iconName}
          inlineSize="fill"
          aspectRatio="1/1"
          loading="eager"
        />
      </s-box>
      <s-paragraph textAlign="center">
        <s-text type="small">{text}</s-text>
      </s-paragraph>
    </s-stack>
  );
}

function CarouselItem({title, description, rating}) {
  return (
    <s-box padding="base" border="none" borderRadius="base">
      <s-stack gap="base">
        <s-heading>{title}</s-heading>
        <StarRating rating={rating} />
        <s-paragraph>
          <s-text type="offset">{description}</s-text>
        </s-paragraph>
      </s-stack>
    </s-box>
  );
}

function Extension() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const settings = shopify.settings?.value ?? {};

  const carouselItems = [
    {
      title: settings.carousel_item_1_title || 'Item 1',
      description: settings.carousel_item_1_description || '',
      rating: parseInt(String(settings.carousel_item_1_rating ?? '5'), 10),
    },
    {
      title: settings.carousel_item_2_title || 'Item 2',
      description: settings.carousel_item_2_description || '',
      rating: parseInt(String(settings.carousel_item_2_rating ?? '5'), 10),
    },
    {
      title: settings.carousel_item_3_title || 'Item 3',
      description: settings.carousel_item_3_description || '',
      rating: parseInt(String(settings.carousel_item_3_rating ?? '5'), 10),
    },
  ];

  const trustIcons = [
    {
      text: settings.trust_icon_1_text || 'Secure Checkout',
      icon: settings.trust_icon_1 || 'lock',
    },
    {
      text: settings.trust_icon_2_text || 'Free Shipping',
      icon: settings.trust_icon_2 || 'truck',
    },
    {
      text: settings.trust_icon_3_text || 'Easy Returns',
      icon: settings.trust_icon_3 || 'return',
    },
  ];

  useEffect(() => {
    if (carouselItems.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
    }, AUTO_PLAY_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [carouselItems.length]);

  return (
    <s-stack gap="base">
      <CarouselItem {...carouselItems[currentIndex]} />

      <s-box padding="base" border="base" borderRadius="base">
        <s-grid gridTemplateColumns="repeat(3, 1fr)" gap="base" justifyItems="center">
          {trustIcons.map((item, index) => (
            <TrustIcon key={index} iconName={item.icon} text={item.text} />
          ))}
        </s-grid>
      </s-box>
    </s-stack>
  );
}
