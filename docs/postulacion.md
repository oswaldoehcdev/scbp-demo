# Ficha de Postulación

Textos formales de postulación del proyecto **SCBP (Sistema de Control de Bienes Públicos)** para el **Movimiento Nacional de Desarrolladores Digitales**, redactados exclusivamente con base en la evidencia verificada en este repositorio y respetando los límites de caracteres del formulario.

::: tip Antes de enviar el formulario
Los campos de **horas** y **duración** incluyen una nota aclaratoria porque este repositorio no almacena bitácoras de tiempo. Verifica ambos valores contra tu registro real antes de enviar la postulación.
:::

---

### 1. Título del Proyecto
Sistema de Control de Bienes Públicos (SCBP)

### 2. Resumen del Proyecto
El Sistema de Control de Bienes Públicos (SCBP) es una aplicación web institucional diseñada para centralizar, verificar y controlar el inventario patrimonial conforme al catálogo SUDEBIP, orientada a dependencias administrativas y equipos de gestión de bienes públicos. Su implementación permite pasar de cargas manuales en hojas de cálculo a un proceso estructurado de importación masiva, certificación previa, registro de movimientos entre departamentos y emisión de actas legales de asignación y custodia (formatos B1 o B2), fortaleciendo la transparencia, la trazabilidad y la eficiencia institucional.

### 3. Línea Temática
Desarrollo de Software

### 4. Objetivo General
Implementar un sistema web institucional para el registro, verificación, trazabilidad y control integral de bienes públicos bajo el estándar del catálogo SUDEBIP, que optimice la gestión de inventario, movimientos y generación de actas legales de custodia.

### 5. Objetivos Específicos *(máx. 1000 caracteres)*

```text
- Centralizar el inventario general de bienes públicos alineado con el catálogo SUDEBIP, facilitando búsqueda por código o serial, control por ubicación y exportación en Excel.
- Automatizar la importación masiva desde archivos Excel y habilitar un flujo previo de verificación y certificación de carga antes de integrar los registros al inventario oficial.
- Gestionar los movimientos operativos mediante traslados entre departamentos, registro de salidas y envíos a reparación.
- Generar actas legales de asignación y custodia de bienes certificados (formatos B1 o B2) asociadas al personal responsable y permitir la liberación controlada de custodia.
- Proveer un panel de control con indicadores patrimoniales consolidados (total de bienes, valor patrimonial, asignados, en depósito y estado físico) junto con la administración de departamentos, personal y usuarios.
```

Conteo exacto: **`[870/1000]`** *(CRLF: 874/1000)*.

### 6. Justificación *(máx. 500 caracteres)*

```text
La gestión patrimonial institucional exige control preciso sobre ubicación, custodia, valoración y trazabilidad de bienes públicos, reduciendo errores y dispersión propios del manejo manual en hojas de cálculo. SCBP atiende esta necesidad con importación masiva y verificación previa, codificación SUDEBIP, registro de movimientos y emisión de actas legales (B1/B2), fortaleciendo la transparencia, la rendición de cuentas y la eficiencia institucional.
```

Conteo exacto: **`[453/500]`**.

### 7. Descripción Técnica del Proyecto *(máx. 1000 caracteres)*

```text
Ciclo de desarrollo iterativo con pruebas de interfaz y despliegue documental continuo (GitHub Actions/Pages). Madurez: prototipo funcional/MVP validado en entorno local con Laravel Sail ^1.41 (Docker); demo en la nube pendiente. Funcionalidades: autenticación institucional, dashboard patrimonial, catálogo SUDEBIP, inventario exportable, importación Excel, verificación y certificación de carga, actas legales (B1/B2), movimientos/traslados y gestión de departamentos, personal y usuarios. Backend: PHP ^8.2 (composer_v8.4.json), Laravel ^12.0, Inertia.js ^2.0, Jetstream ^5.4, Sanctum ^4.0, maatwebsite/excel ^3.1, dedoc/scramble ^0.13.10 (OpenAPI) y tightenco/ziggy ^2.0. Estándares y calidad: PSR-4, Laravel Pint ^1.24, PHPUnit ^11.5.3 y codificación SUDEBIP. Portal documental: VitePress 1.6.4, Vue 3.5, Vite 5.4 y Node.js 20. BD: PostgreSQL en entorno local de pruebas; SQLite referenciado en script base de composer.
```

Conteo exacto: **`[924/1000]`**.

### 8. Estado Actual
Prototipo funcional / MVP validado en entorno local (Laravel Sail/Docker) con datos de prueba operativos (472 bienes registrados en las capturas de verificación: dashboard, importación Excel, certificación de carga, movimientos, generación de actas y gestión de usuarios). El sitio documental estático ya se despliega en GitHub Pages, mientras que el entorno interactivo en la nube se encuentra planificado para la siguiente fase.

### 9. Total de Horas de Desarrollo
**280 horas** *(estimado — no constan bitácoras ni registros de horas en este repositorio; ajustar con el dato real del proyecto principal antes de enviar)*.

### 10. Duración del Desarrollo *(máx. 12 meses)*
**2 meses** de trabajo continuo registrado en la etapa validada *(enero–febrero de 2026, según las fechas evidenciadas en las capturas de prueba del sistema)*. Para el plan de continuidad del próximo año quedan disponibles hasta **10 meses** adicionales dentro del tope máximo de **12 meses**.
