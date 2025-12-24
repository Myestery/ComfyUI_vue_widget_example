/**
 * Test Vue Widget Extension
 *
 * Demonstrates how to register custom Vue widgets for ComfyUI nodes.
 * Widgets are built from .vue SFC files using Vite.
 */

import './styles.css'
import { app } from '../../scripts/app.js'

// Import Vue components
import WidgetStarRating from './WidgetStarRating.vue'
import WidgetProgressBar from './WidgetProgressBar.vue'

// Register the extension (app is exposed globally by ComfyUI)
app.registerExtension({
  name: 'TestVueWidgets',

  getCustomVueWidgets() {
    return {
      star_rating: {
        component: WidgetStarRating,
        aliases: ['STAR_RATING']
      },
      progress_bar: {
        component: WidgetProgressBar,
        aliases: ['PROGRESS_BAR']
      }
    }
  }
})
