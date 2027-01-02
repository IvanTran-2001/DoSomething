# Paper and pen

Use [the theme](../../apps/mobile/src/ui/theme.ts) for colour, type and spacing. Warm paper and faint blue dots form the background. Dark ink carries the text, blue pen identifies actions and yellow marker emphasises a section. Native system fonts preserve text scaling and multilingual fallback.

## Shared components

| Component | Use |
| --- | --- |
| PaperPage | Safe areas, dot paper, keyboard avoidance and a centred reading column |
| Wordmark | Pencil drawing and product name |
| PaperText | Title, heading, body, label, caption and error variants |
| MarkedHeading | A short section heading with a marker stroke |
| InkButton | Primary and retry actions, pressed feedback and busy state |

A future screen might compose them like this.

```tsx
<PaperPage>
  <Wordmark />
  <PaperText variant="title" accessibilityRole="header">Discover</PaperText>
  <InkButton label="Show ideas" onPress={showIdeas} />
</PaperPage>
```

Keep spacing between sections in the screen. Use typography.body for native text inputs. Decorative ink must ignore touches and screen readers. Avoid drawing a native view for every dot. The SVG pattern repeats a single tile.

## Review

Check a small screen, large text, a visible keyboard, and long notes. Verify legible contrast, accessible button names, visible focus and disabled states, and touch targets of at least 44 points. Exercise loading, empty, error, retry and populated screens. Use synthetic examples for screenshots.
