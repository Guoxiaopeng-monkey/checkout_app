import '@shopify/ui-extensions/preact';
import {render} from 'preact';
import {useState, useEffect} from 'preact/hooks';

export default async () => {
  render(<Extension />, document.body);
};

const AUTO_PLAY_INTERVAL_MS = 4000;

function StarRating({rating}) {
  return (
    <s-stack direction="inline" gap="none" alignItems="center">
      {[1, 2, 3, 4, 5].map((star) => (
        <s-icon
          key={star}
          type={star <= rating ? 'star-filled' : 'star'}
          size="small"
          tone="warning"
        />
      ))}
    </s-stack>
  );
}

function TrustIcon({iconName, text}) {
  const iconMap = {
    lock: 'lock',
    shield: 'lock',
    truck: 'truck',
    creditcard: 'credit-card',
    return: 'return',
    support: 'question-circle',
  };

  return (
    <s-stack gap="small" alignItems="center">
      <s-icon type={iconMap[iconName] || 'info'} size="base" tone="warning" />
      <s-text type="small">{text}</s-text>
    </s-stack>
  );
}

function CarouselItem({title, description, rating}) {
  return (
    <s-box padding="base" border="base" borderRadius="base">
      <s-stack gap="base">
        <s-heading>{title}</s-heading>
        <StarRating rating={rating} />
        <s-text>{description}</s-text>
      </s-stack>
    </s-box>
  );
}

function Extension() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const settings = shopify.settings?.value ?? {};

  const carouselTitle = settings.carousel_title || '';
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
      {carouselTitle ? <s-heading>{carouselTitle}</s-heading> : null}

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
