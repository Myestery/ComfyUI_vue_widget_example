# Test Vue Widget Node

A ComfyUI custom node demonstrating Vue widget registration using `.vue` SFC files.

## Project Structure

```
test_vue_widget_node/
├── __init__.py              # Python node definitions
├── README.md
└── web/
    ├── src/
    │   ├── extension.js     # Entry point - registers extension
    │   ├── styles.css       # Tailwind directives
    │   └── WidgetStarRating.vue
    ├── dist/                # Build output (loaded by ComfyUI)
    │   └── extension.js     # Single file with CSS inlined
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.js
    └── postcss.config.js
```

## Setup

```bash
cd web
pnpm install
```

## Development

Watch mode - rebuilds on file changes:
```bash
pnpm dev
```

Production build:
```bash
pnpm build
```

## Creating Vue Widgets

### 1. Create a Vue Component

```vue
<!-- src/WidgetExample.vue -->
<template>
  <div class="flex items-center gap-2 py-1">
    <span class="text-xs text-gray-400">{{ widget.label }}</span>
    <!-- Your widget UI -->
  </div>
</template>

<script setup>
const { computed } = window.Vue

const props = defineProps({
  widget: { type: Object, required: true }
})

const modelValue = defineModel({ default: 0 })
</script>
```

### 2. Register in extension.js

```javascript
import WidgetExample from './WidgetExample.vue'

window.app.registerExtension({
  name: 'MyExtension',

  getCustomVueWidgets() {
    return {
      my_widget: {
        component: WidgetExample,
        aliases: ['MY_WIDGET']
      }
    }
  }
})
```

### 3. Use in Python Node

```python
class MyNode:
    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "value": ("INT", {
                    "display": "my_widget",  # Matches the key in getCustomVueWidgets
                }),
            },
        }
```

## Key Points

- **Vue is external**: ComfyUI exposes Vue on `window.Vue`, so it's not bundled
- **Use `window.app`**: The ComfyUI app instance is available globally
- **`display` field**: Maps Python inputs to Vue widget components
- **Tailwind CSS**: Available for styling, processed at build time
- **Single file output**: CSS is inlined into `extension.js` (ComfyUI only loads one JS file per extension)
