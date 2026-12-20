# Arquitectura y Módulos

Esta sección describe la arquitectura general, los módulos funcionales, el flujo operativo, los roles conceptuales y el stack tecnológico del **Sistema de Control de Bienes Públicos (SCBP)**, estrictamente respaldados por la evidencia técnica disponible en este repositorio (`composer_v8.4.json`, flujos de despliegue y capturas verificadas).

## Enfoque arquitectónico

SCBP adopta una arquitectura web monolítica moderna basada en **Laravel** con integración **Inertia.js**, que separa la lógica de negocio y seguridad en el servidor respecto de la presentación interactiva de la interfaz, manteniendo un flujo de desarrollo unificado.

```text
+-------------------------------------------------------------------+
|                        Navegador del Usuario                      |
|               (Interfaz web de gestión patrimonial)               |
+---------------------------------+---------------------------------+
                                  | HTTPS (sesión / Inertia.js)
                                  v
+-------------------------------------------------------------------+
|                     Backend Web — Laravel 12                      |
|  - Autenticación y sesiones: Jetstream + Sanctum                  |
|  - Rutas compartidas: Ziggy                                       |
|  - Importación / exportación Excel: Maatwebsite Excel             |
|  - Documentación de API (OpenAPI): Scramble                       |
+---------------------------------+---------------------------------+
                                  | Eloquent ORM
                                  v
+-------------------------------------------------------------------+
|                   Base de Datos Relacional                        |
|  - Motor observado en entorno de pruebas: PostgreSQL              |
|  - Script base de composer referencia SQLite por defecto          |
|  - Parámetros de conexión (<HOST>, <DB_NAME>) fuera del repo      |
+-------------------------------------------------------------------+
```

::: note Alcance del portal documental
El sitio que estás consultando (`scbp-demo`) es independiente de la aplicación principal: es un portal estático generado con **VitePress** y publicado automáticamente en **GitHub Pages** mediante **GitHub Actions** (`.github/workflows/deploy.yml`).
:::

## Módulos funcionales evidenciados

La estructura de navegación del sistema se organiza en tres bloques principales:

### Inicio (`HOME`)
- **Dashboard (Panel de Control):** Indicadores consolidados de gestión patrimonial (`Total Bienes`, `Valor Patrimonial`, `Asignados`, `En Depósito`), gráfico de barras de **Distribución por Departamento** y gráfico de dona de **Estado Físico**.

### Inventario (`INVENTARIO`)
- **Catálogo SUDEBIP:** Referencia institucional para la clasificación y codificación estandarizada de los bienes públicos.
- **Bienes (Inventario General):** Consulta paginada y ordenable por código interno, descripción SUDEBIP, ubicación/responsable, marca/modelo, estatus y valor en bolívares; incluye búsqueda por código o serial y exportación a Excel.
- **Importar Excel:** Carga masiva de bienes mediante arrastrar/soltar o selector de archivos. Permite configurar la estrategia de ubicación: detección automática desde la columna `"Ubicación"` del archivo o activación de `"Forzar Departamento"`.
- **Verificar Carga:** Bandeja intermedia de revisión y certificación previa de los bienes importados antes de integrarlos al inventario oficial. Incluye contador de pendientes, búsqueda por código, descripción, serial o ubicación, edición individual y certificación por selección.
- **Generar Actas (Motor de Actas):** Selección de bienes certificados y asignación a un funcionario responsable para la emisión de actas legales (**B1** o **B2**; se evidencia la acción `Generar Acta B1 (Muebles)`) y la operación de **Liberar Custodia**.
- **Movimientos:** Gestión de movimientos y traslados de bienes entre departamentos, registro de salidas y envíos a reparación, con búsqueda por código, serial o descripción.

### Administración (`ADMINISTRACIÓN`)
- **Departamentos:** Organización estructural y ubicaciones físicas de la institución.
- **Personal:** Registro del personal susceptible de figurar como responsable o custodio en las actas.
- **Usuarios:** Administración de cuentas con acceso al sistema (alta, edición, eliminación, ordenamiento y paginación).

## Flujo principal de trazabilidad patrimonial

```text
[1. Archivo Excel]
        |
        v
[2. Importación Masiva]  --> Detección automática o departamento forzado
        |
        v
[3. Verificación de Carga] --> Revisión individual / certificación por lote
        |
        v
[4. Inventario Oficial (SUDEBIP)] --> Indicadores en Dashboard y exportación
        |
        +--> [5a. Movimientos / Traslados] (departamentos, salidas, reparación)
        |
        +--> [5b. Motor de Actas (B1/B2)] (asignación o liberación de custodia)
```

Esta separación entre **importación masiva** y **verificación de carga** garantiza que ningún registro cargado desde hojas de cálculo impacte el inventario oficial sin revisión previa.

## Roles conceptuales del sistema

De acuerdo con la separación funcional observada en la interfaz, el sistema contempla los siguientes perfiles conceptuales *(la matriz exacta de permisos por rol reside en el repositorio principal de la aplicación)*:

| Rol conceptual | Responsabilidades principales |
| --- | --- |
| **Administrador del sistema** | Gestión de usuarios, departamentos, personal y supervisión general de la plataforma. |
| **Operador / Gestor de bienes** | Importación masiva Excel, verificación y certificación de carga, registro de movimientos, emisión de actas (B1/B2) y exportación de reportes. |
| **Responsable / Custodio (Personal)** | Funcionario asociado a la custodia de bienes certificados mediante actas legales de asignación (no implica acceso directo obligatorio como usuario). |
| **Consulta / Invitado (entorno demo)** | Perfil de solo lectura previsto para futuras demostraciones públicas controladas. |

## Stack tecnológico y estándares

### Backend (respaldado en `docs/composer_v8.4.json`)

| Categoría | Tecnología / Paquete | Versión declarada | Uso principal |
| --- | --- | --- | --- |
| Lenguaje | PHP | `^8.2` | Lenguaje principal del backend (archivo `composer_v8.4.json`) |
| Framework | Laravel (`laravel/framework`) | `^12.0` | Núcleo MVC, ORM, migraciones, colas y seguridad |
| Puente SPA | Inertia.js (`inertiajs/inertia-laravel`) | `^2.0` | Integración de vistas reactivas sin API REST manual |
| Autenticación | Laravel Jetstream / Sanctum | `^5.4` / `^4.0` | Gestión de acceso, sesiones y autenticación de API |
| Hojas de cálculo | Maatwebsite Excel (`maatwebsite/excel`) | `^3.1` | Importación masiva y exportación de inventarios en Excel |
| Documentación API | Scramble (`dedoc/scramble`) | `^0.13.10` | Generación de documentación OpenAPI |
| Enrutamiento | Ziggy (`tightenco/ziggy`) | `^2.0` | Exposición controlada de rutas de Laravel |
| Consola / diagnóstico | Laravel Tinker / Pail / Collision | `^2.10.1` / `^1.2.2` / `^8.6` | Depuración e inspección en entorno de desarrollo |

### Calidad, pruebas y entorno local

| Herramienta | Versión declarada | Propósito |
| --- | --- | --- |
| PHPUnit | `^11.5.3` | Pruebas automatizadas |
| Laravel Pint | `^1.24` | Estándar de formato y estilo de código PHP |
| Laravel Sail | `^1.41` | Entorno local reproducible basado en Docker |
| Mockery / Faker | `^1.6` / `^1.23` | Dobles de prueba y generación de datos ficticios |

### Base de datos y estándares aplicados

- **Base de datos:** PostgreSQL fue observado como motor relacional en el entorno local de pruebas *(sin exponer `<HOST>`, puerto ni `<DB_NAME>`)*. El archivo `composer_v8.4.json` también incluye la referencia estándar de Laravel a SQLite en su script inicial `post-create-project-cmd`.
- **Estándares técnicos:** Autocarga **PSR-4** (`App\`, `Database\Factories\`, `Database\Seeders\`, `Tests\`), estilo de código validado con **Laravel Pint** y documentación de endpoints orientada a **OpenAPI** mediante Scramble.
- **Estándar funcional:** Codificación patrimonial conforme al catálogo **SUDEBIP** y flujo de emisión de actas legales (**B1/B2**).

### Portal de documentación (`scbp-demo`)

- **Generador estático:** VitePress `^1.6.4` (sobre Vue `^3.5.48` y Vite `^5.4.21`).
- **Entorno de compilación:** Node.js `20`.
- **CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`) con despliegue automatizado a GitHub Pages al actualizar la rama `main`.

## Requerimientos técnicos y despliegue

- **Entorno de desarrollo / validación local:** PHP `^8.2`, Composer, Node.js y Docker (vía Laravel Sail) junto con una instancia de base de datos relacional (`<DB_HOST>`, `<DB_PORT>`, `<DB_NAME>` definidos únicamente mediante variables de entorno `.env` fuera del control de versiones).
- **Seguridad básica:** Ningún archivo `.env`, secreto, token, clave `APP_KEY` ni credencial de base de datos se almacena en este repositorio.
- **Pendientes para producción (próxima fase):** Definición del entorno en la nube, configuración de respaldos, manuales de usuario y habilitación de un entorno de demostración con datos sintéticos y acceso de solo lectura.
