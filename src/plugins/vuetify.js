import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// Material 3 style tonal tokens, light theme
const appLight = {
  dark: false,
  colors: {
    background: '#FBFBFD',
    surface: '#FFFFFF',
    'surface-variant': '#F5F5F7',
    primary: '#0071E3',
    'primary-container': '#E5F0FF',
    'on-primary-container': '#002D5C',
    secondary: '#5E5CE6',
    success: '#34C759',
    'success-container': '#E3F7E8',
    warning: '#FF9F0A',
    'warning-container': '#FFF3DC',
    error: '#FF3B30',
    'error-container': '#FFE5E3',
  },
}

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'appLight',
    themes: { appLight },
  },
  defaults: {
    VBtn: { rounded: 'pill', elevation: 0 },
    VExpansionPanels: { variant: 'accordion', elevation: 0 },
  },
})
