# Demo en vivo y capturas

El entorno interactivo en la nube se habilitará en la siguiente fase. Mientras tanto, esta página reúne las capturas auditadas y sanitizadas de la interfaz funcional ejecutada en entorno local con datos de prueba.

## Estado del hosting interactivo

::: warning Entorno en la nube — Espacio reservado
- **URL pública de demostración:** `<URL_DEMO_PENDIENTE>`
- **Estado:** En planificación para la siguiente fase del proyecto.
- **Modalidad prevista:** Datos sintéticos de demostración y cuenta de prueba de **solo lectura**.
- **Credenciales de prueba (cuando se habilite):** Usuario `ejemplo@dominio.org` / Contraseña `<DEFINIR_EN_PUBLICACION>` *(no publicar credenciales reales ni administrativas)*.
:::

## Recorrido en video

Espacios reservados para enlaces públicos o no listados una vez grabado el recorrido:

- **YouTube (no listado):** `<ENLACE_YOUTUBE_PENDIENTE>`
- **Google Drive (solo lectura):** `<ENLACE_DRIVE_PENDIENTE>`

## Tabla resumen de capturas verificadas

Todas las capturas incluidas en esta galería fueron revisadas para descartar credenciales, tokens, correos personales, rutas locales absolutas o trazas de error.

| # | Módulo | Descripción | Evidencia |
| --- | --- | --- | --- |
| 1 | Acceso | Pantalla institucional de inicio de sesión | [Ver captura](#_1-inicio-de-sesion) |
| 2 | Dashboard | Panel de control con KPIs y gráficos patrimoniales | [Ver captura](#_2-panel-de-control-dashboard) |
| 3 | Inventario | Listado general alineado con SUDEBIP y exportación Excel | [Ver captura](#_3-inventario-general-de-bienes) |
| 4 | Importación | Carga masiva desde Excel y estrategia de ubicación | [Ver captura](#_4-importacion-masiva-de-excel) |
| 5 | Verificación | Bandeja previa de certificación de carga | [Ver captura](#_5-verificacion-y-certificacion-de-carga) |
| 6 | Búsqueda UX | Filtrado extendido por código, descripción, serial o ubicación | [Ver captura](#_6-busqueda-extendida-en-verificacion) |
| 7 | Movimientos | Traslados entre departamentos, salidas y reparación | [Ver captura](#_7-gestion-de-movimientos-y-traslados) |
| 8 | Actas (selección) | Selección de bienes certificados y responsable | [Ver captura](#_8-motor-de-actas-asignacion-de-bienes) |
| 9 | Actas (acciones) | Emisión de Acta B1 (Muebles) y liberación de custodia | [Ver captura](#_9-acciones-del-motor-de-actas) |

::: info Nota sobre privacidad
La captura del módulo de **Gestión de Usuarios** fue excluida intencionalmente de esta galería pública porque contenía nombres y correos de cuentas de prueba en el entorno local. El módulo existe y es funcional dentro de la aplicación, y se mostrará únicamente cuando se genere una captura con datos ficticios anonimizados.
:::

## Galería de módulos

### 1. Inicio de sesión

Formulario de acceso con correo institucional, contraseña con visibilidad opcional, opción *Recuérdame* y recuperación de contraseña.

![Pantalla de inicio de sesión institucional de SCBP](./images/demo/login_page_1772070626534.png)

### 2. Panel de Control (Dashboard)

Resumen ejecutivo con indicadores consolidados de **Total Bienes**, **Valor Patrimonial**, **Asignados** y **En Depósito**, más los gráficos de **Distribución por Departamento** y **Estado Físico** *(cifras correspondientes al conjunto de prueba cargado durante la validación local)*.

![Panel de Control de SCBP con indicadores y gráficos](./images/demo/dashboard_page_1772070659807.png)

### 3. Inventario General de Bienes

Consulta estructurada con código interno ordenable, descripción y código **SUDEBIP**, ubicación/responsable, marca, modelo, estatus, valor patrimonial, buscador y exportación a Excel.

![Inventario General de Bienes con catálogo SUDEBIP](./images/demo/assets_list_1772070691445.png)

### 4. Importación Masiva de Excel

Carga masiva mediante arrastrar y soltar o selector de archivo, con opción para **Forzar Departamento** o detectar automáticamente la ubicación desde la columna `"Ubicación"` del archivo Excel.

![Módulo de Importación Masiva de Bienes desde Excel](./images/demo/import_module_1772070705239.png)

### 5. Verificación y Certificación de Carga

Bandeja de control de calidad previa que permite revisar, editar y certificar bienes importados antes de su integración definitiva al inventario oficial.

![Bandeja de Verificación de Carga de bienes importados](./images/bienes_verificados_exito_1771455682001.png)

### 6. Búsqueda extendida en verificación

Mejora de experiencia de usuario que habilita el filtrado simultáneo por código, descripción, serial o ubicación dentro de la bandeja de certificación.

![Verificación de Carga con búsqueda extendida](./images/verificar_bienes_ui_fix_1771457352530.png)

### 7. Gestión de Movimientos y Traslados

Registro y gestión de traslados de bienes entre departamentos, salidas o envíos a reparación, con búsqueda rápida por código, serial o descripción.

![Interfaz de Gestión de Movimientos y Traslados](./images/demo/movimientos_interface_1772070770567.png)

### 8. Motor de Actas (Asignación de Bienes)

Flujo guiado para seleccionar bienes certificados y asignar un funcionario responsable previo a la generación del acta legal correspondiente (**B1** o **B2**).

![Módulo Motor de Actas para asignación de bienes](./images/demo/generar_actas_module_1772070782049.png)

### 9. Acciones del Motor de Actas

Controles inferiores de operación para limpiar selección, **Liberar Custodia** o **Generar Acta B1 (Muebles)** sobre el conjunto seleccionado.

![Acciones de generación de acta B1 y liberación de custodia](./images/demo/generar_actas_actions_list_1772070960815.png)
