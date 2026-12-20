---
layout: home

hero:
  name: "SCBP"
  text: "Sistema de Control de Bienes Públicos"
  tagline: "Gestión eficiente, verificable y transparente del inventario patrimonial institucional bajo el estándar SUDEBIP."
  image:
    src: ./images/demo/dashboard_page_1772070659807.png
    alt: Vista previa del Panel de Control de SCBP
  actions:
    - theme: brand
      text: Ver Demo y Capturas
      link: /demo-en-vivo
    - theme: alt
      text: Arquitectura Técnica
      link: /arquitectura
    - theme: alt
      text: Ficha de Postulación
      link: /postulacion

features:
  - title: Inventario alineado con SUDEBIP
    details: Registro centralizado de bienes públicos con código interno, descripción SUDEBIP, ubicación, marca, modelo, estatus y valor patrimonial, con búsqueda y exportación en Excel.
  - title: Importación masiva y certificación previa
    details: Carga de archivos Excel con detección automática de ubicación (o asignación forzada de departamento) seguida de una bandeja de verificación y certificación antes de integrar los registros al inventario oficial.
  - title: Trazabilidad, movimientos y actas legales
    details: Gestión de traslados entre departamentos, salidas y envíos a reparación, junto con el motor de generación de actas legales de asignación y custodia (B1/B2) y liberación controlada.
  - title: Panel de indicadores y administración
    details: Consolidación visual de total de bienes, valor patrimonial, asignación, distribución por departamento y estado físico, además de la gestión de departamentos, personal y usuarios.
---

## Estado del proyecto y del despliegue

| Componente | Estado actual | Observaciones |
| --- | --- | --- |
| **Aplicación web SCBP** | Prototipo funcional / MVP validado localmente | Verificada en entorno Docker local con Laravel Sail y datos de prueba (472 bienes en las capturas de validación). |
| **Portal de documentación (`scbp-demo`)** | Publicado (sitio estático) | Construido con VitePress y desplegado de forma continua en GitHub Pages mediante GitHub Actions. |
| **Entorno interactivo en la nube** | Pendiente (siguiente fase) | Se habilitará en una fase posterior con acceso de demostración controlado. Ver [Demo en vivo](/demo-en-vivo). |

::: info Postulación institucional
Este portal reúne la documentación técnica, la evidencia visual sanitizada y la ficha de postulación del proyecto **SCBP** para el **Movimiento Nacional de Desarrolladores Digitales**. Consulta los textos preparados con control de caracteres en la [Ficha de Postulación](/postulacion).
:::

## Privacidad y alcance de esta publicación

En este repositorio público únicamente se incluyen descripciones funcionales y arquitectónicas, la declaración de dependencias backend (`composer_v8.4.json`) y capturas depuradas con fines demostrativos. **No** se publican credenciales, tokens, cadenas de conexión, direcciones internas ni datos personales de terceros.
