# HOPE by Fatima — Asset Placement Guide

## Logo
Place your approved logo file at:
```
assets/logo.png        (primary, for light backgrounds)
assets/logo-white.png  (optional reversed version for dark backgrounds)
```

## Fonts
Place licensed font files at:
```
assets/fonts/Asheya.woff2
assets/fonts/Asheya.woff
assets/fonts/Asheya-Italic.woff2
assets/fonts/Asheya-Italic.woff
assets/fonts/Shaena-Light.woff2
assets/fonts/Shaena-Light.woff
assets/fonts/Shaena-Regular.woff2
assets/fonts/Shaena-Regular.woff
assets/fonts/Shaena-Medium.woff2
assets/fonts/Shaena-Medium.woff
```

## Photography
Replace the CSS gradient placeholders in the following classes with your `<img>` tags or background-image URLs:

| CSS Class / Element | Recommended Dimensions | Content |
|---|---|---|
| `.hero__placeholder` | 2400×1600px | Hero editorial image or video |
| `.craft-card__media--makhour` | 800×1067px | Makhour garment detail |
| `.craft-card__media--dars` | 800×1067px | Dars tailoring process |
| `.craft-card__media--mlaqiya` | 800×1067px | Mlaqiya embroidery close-up |
| `.product-card__media--1` through `--4` | 600×900px | Product photography |
| `.editorial-banner__media` | 2000×1200px | Editorial lifestyle image |
| `.detail-grid__item--1` through `--3` | 600×900px | Detail/texture photography |
| `.founder-section__portrait` | 600×800px | Fatima portrait |
| `.instagram-grid__item--1` through `--6` | 600×600px | Instagram feed images |
| `.about-craft__image-1/2` | 600×800px | Atelier/craft photography |
| `.founder-full__image` | 600×800px | Full-page founder portrait |

## Shopify Migration Notes
When migrating to Shopify:
1. Use Dawn or Prestige as the base theme
2. Extract the CSS variables into theme settings
3. Replace static HTML product cards with Liquid `product` objects
4. Connect the newsletter form to Klaviyo or Shopify Email
5. Use Shopify's native wishlist or a third-party app (Wishlist King)
6. Instagram integration via Shopify Social Commerce or Instafeed app
7. Arabic RTL: add `dir="rtl"` to `<html>` and duplicate stylesheets with RTL overrides

## Brand Colors (for Shopify theme settings)
- Deep Plum: #6E256A
- Midnight Blue: #343D5E
- Soft Blush: #E0B7D6
- Warm Ivory: #F2E5D5
- Sunset Peach: #F2AB91
- Deep Charcoal: #231F20
- Pure White: #FFFFFF
