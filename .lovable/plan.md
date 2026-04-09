

## Plan: Elevate Footer Design

**Current state**: The footer has a dark `bg-foreground` background with small, low-contrast text for the credit line and tagline.

**Changes to `src/components/wedding/Footer.tsx`**:

1. **Background**: Replace solid `bg-foreground` with a rich gradient that matches the site's ivory/champagne/gold palette — a deep warm tone fading to darker, consistent with the luxury aesthetic.

2. **Add decorative ornament**: Include a `✦` ornamental divider (matching the site's existing ornament style) between the date and the credit section.

3. **Credit line styling**: Make "Made by Keerthi Jayaraajan" larger (`text-sm`), use the gold color with full opacity, and add letter-spacing for elegance.

4. **Tagline styling**: Increase to `text-xs`, use a softer gold/champagne tone instead of the barely-visible `background/30`, add more letter-spacing.

5. **Add a subtle top border**: A gold gradient line at the top of the footer for visual separation.

6. **Wider gold divider**: Expand the existing gradient divider line from `w-16` to `w-24` for more presence.

All changes are confined to a single file: `src/components/wedding/Footer.tsx`.

