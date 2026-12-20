export default {
  base: '/scbp-demo/',
  lang: 'es-VE',
  title: 'SCBP',
  titleTemplate: ':title — SCBP Docs',
  description: 'Portal técnico de demostración y postulación del Sistema de Control de Bienes Públicos (SCBP)',
  lastUpdated: true,

  themeConfig: {
    siteTitle: 'SCBP — Demo y Documentación',

    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Arquitectura', link: '/arquitectura' },
      { text: 'Demo en vivo', link: '/demo-en-vivo' },
      { text: 'Postulación', link: '/postulacion' }
    ],

    sidebar: [
      {
        text: 'Portal SCBP',
        items: [
          { text: 'Resumen ejecutivo', link: '/' },
          { text: 'Arquitectura y módulos', link: '/arquitectura' },
          { text: 'Demo en vivo y capturas', link: '/demo-en-vivo' },
          { text: 'Ficha de postulación', link: '/postulacion' }
        ]
      }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Buscar',
            buttonAriaLabel: 'Buscar en la documentación'
          },
          modal: {
            noResultsText: 'Sin resultados para',
            resetButtonTitle: 'Limpiar búsqueda',
            footer: {
              selectText: 'para seleccionar',
              navigateText: 'para navegar',
              closeText: 'para cerrar'
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: 'En esta página'
    },

    docFooter: {
      prev: 'Anterior',
      next: 'Siguiente'
    },

    returnToTopLabel: 'Volver arriba',
    sidebarMenuLabel: 'Menú',
    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Cambiar a modo claro',
    darkModeSwitchTitle: 'Cambiar a modo oscuro',
    lastUpdatedText: 'Última actualización',

    footer: {
      message: 'Documentación técnica para postulación ante el Movimiento Nacional de Desarrolladores Digitales.',
      copyright: 'Sistema de Control de Bienes Públicos (SCBP) — Sitio estático desplegado en GitHub Pages.'
    }
  }
}
