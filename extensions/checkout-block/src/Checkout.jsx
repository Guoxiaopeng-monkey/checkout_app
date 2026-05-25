import "@shopify/ui-extensions/preact";
import { render } from "preact";

export default async () => {
  render(<Extension />, document.body);
};

function Extension() {
  const settings = shopify.settings?.value ?? {};
  const bannerImageUrl = settings.banner_image_url;

  if (!shopify.instructions.value.metafields.canSetCartMetafields) {
    return (
      <banner heading="checkout-block" tone="warning">
        <text>Cart metafield changes are not supported in this checkout</text>
      </banner>
    );
  }

  const freeGiftRequested = shopify.appMetafields.value.find(
    (appMetafield) =>
      appMetafield.target.type === "cart" &&
      appMetafield.metafield.namespace === "$app" &&
      appMetafield.metafield.key === "requestedFreeGift",
  );

  return (
    <banner heading="checkout-block">
      <stack gap="base">
        {bannerImageUrl && (
          <img
            src={bannerImageUrl}
            alt="Checkout banner"
            style={{ maxWidth: "100%", height: "auto" }}
          />
        )}
        <text>Welcome to the extension!</text>
        <checkbox
          checked={freeGiftRequested?.metafield?.value === "true"}
          onChange={onCheckboxChange}
        >
          <text>I would like a free gift with my order</text>
        </checkbox>
      </stack>
    </banner>
  );

  async function onCheckboxChange(event) {
    const isChecked = event.target.checked;
    const result = await shopify.applyMetafieldChange({
      type: "updateCartMetafield",
      metafield: {
        namespace: "$app",
        key: "requestedFreeGift",
        value: isChecked ? "true" : "false",
        type: "boolean",
      },
    });
    console.log("applyMetafieldChange result", result);
  }
}
