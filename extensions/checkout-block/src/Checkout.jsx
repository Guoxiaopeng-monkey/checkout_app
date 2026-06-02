import "@shopify/ui-extensions/preact";
import { render } from "preact";

export default async () => {
  render(<Extension />, document.body);
};

const DEFAULT_ASPECT_RATIO = "16/9";
const ASPECT_RATIO_REGEX = /^\s*\d+(\.\d+)?\s*(\/\s*\d+(\.\d+)?\s*)?$/;

function normalizeAspectRatio(value) {
  if (typeof value !== "string") return DEFAULT_ASPECT_RATIO;
  const trimmed = value.trim();
  if (!trimmed) return DEFAULT_ASPECT_RATIO;
  return ASPECT_RATIO_REGEX.test(trimmed) ? trimmed : DEFAULT_ASPECT_RATIO;
}

function Extension() {
  const settings = shopify.settings?.value ?? {};
  const bannerImageUrl = settings.banner_image_url;
  const aspectRatio = normalizeAspectRatio(settings.banner_image_aspect_ratio);

  if (!bannerImageUrl) {
    return null;
  }

  return (
    <s-box padding="none" inlineSize="fill">
      <s-image
        src={bannerImageUrl}
        alt="Checkout banner"
        inlineSize="fill"
        aspectRatio={aspectRatio}
        objectFit="cover"
        borderRadius="base"
        loading="eager"
      />
    </s-box>
  );
}
