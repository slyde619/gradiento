# Gradient Border Customizer

A visual tool to create beautiful CSS gradient borders with real-time preview. Built with React and Tailwind CSS.

## What is this?

This is an interactive tool that helps you design gradient borders without writing CSS by hand. You adjust sliders and pick colors, and it generates the CSS code for you.

## Features

- **Pick your colors** - Choose 2 or 3 colors for your gradient
- **Choose gradient style** - Linear, conic, or radial gradients
- **Customize everything** - Border width, corner radius, rotation angle
- **Add effects** - Optional animation and glow effects
- **See it live** - Preview updates instantly as you make changes
- **Copy the code** - Get the CSS with one click

## How to use it

1. Pick your colors using the color pickers
2. Choose between linear, conic, or radial gradient
3. Adjust the angle (for linear and conic)
4. Set your border width and corner radius
5. Turn on animation or glow if you want
6. Click "Copy" to get the CSS code
7. Paste the CSS into your project

## Installation

```bash
# Make sure you have React and Tailwind CSS set up

# Install Lucide React for icons
pnpm install lucide-react
```

## Using the component

```jsx
import GradientBorderCustomizer from "./GradientBorderCustomizer";

function App() {
  return <GradientBorderCustomizer />;
}
```

## How the gradient border works

The technique uses CSS pseudo-elements and mask properties:

1. A `::before` pseudo-element creates the gradient background
2. The `padding` on this element controls how thick the border is
3. CSS `mask-composite: exclude` hides the inner part, leaving just the border
4. The gradient can be animated by changing `background-position`

## Requirements

- React (with hooks support)
- Tailwind CSS
- Lucide React (for icons)

## Browser support

Works in all modern browsers that support CSS mask properties (Chrome, Firefox, Safari, Edge).

## Tips

- Start with the default settings and tweak from there
- Use 2 colors for cleaner gradients
- Keep border width between 2-4px for best results
- Animation looks best with linear gradients
- Glow effect works great with bright colors

## License

Free to use however you want.
