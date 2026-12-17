# Lecturas para Todos

Aplicación web de consulta bibliotecaria desarrollada con **React 19, Vite 8, Redux Toolkit y Tailwind CSS 4**. Permite consultar un catálogo de libros, filtrar por género literario y revisar usuarios e historiales de préstamos.

Integra servicios **REST y GraphQL** mediante **Mock Service Worker (MSW)**, navegación con React Router, gestión de estado global y pruebas automatizadas con Jest, React Testing Library y Cypress.

## 1. Funcionalidades

### Inicio

- Presentación de la biblioteca y acceso a sus secciones principales.
- Indicadores: **12 libros registrados**, **8 usuarios registrados** y **14 préstamos activos**.
- Estados de carga, mensajes de error en español y reintento de consultas.
- Interfaz adaptable a escritorio y dispositivos móviles.

### Catálogo de libros

- Consulta de 12 libros de los géneros **Novela**, **Ciencia ficción** y **Misterio**.
- Filtrado por género, con selección conservada durante la navegación gracias a Redux Toolkit.
- Información bibliográfica, disponibilidad de ejemplares y usuarios con préstamos asociados.
- Límite de visualización de hasta 10 libros por género.

### Usuarios y préstamos

- Consulta de 8 usuarios registrados y 16 registros de préstamo.
- Distinción entre **14 préstamos activos** y **2 devueltos**.
- Historial por usuario, con libro, autor, ISBN y fechas correspondientes.

### Navegación y diseño

- Rutas **Inicio**, **Catálogo de libros** y **Usuarios y préstamos**.
- Página **404** con regreso al inicio.
- Diseño responsive mediante Tailwind CSS.
- **HashRouter** para navegación en alojamientos estáticos como GitHub Pages.

**Alcance:** el sistema es de **solo lectura**. No realiza creación, modificación ni eliminación de libros, usuarios o préstamos, conforme al caso planteado.

## 2. Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 | Componentes e interfaz de usuario |
| Vite 8.4.4 | Servidor de desarrollo y compilación |
| JavaScript / JSX | Lógica y vistas |
| Tailwind CSS 4 | Diseño y adaptación responsive |
| React Router | Navegación con HashRouter |
| Redux Toolkit | Estado global de biblioteca y filtros |
| REST | Consulta de catálogo |
| GraphQL | Consulta de datos de biblioteca |
| MSW | Servicios simulados y escenarios de error |
| Jest | Pruebas unitarias y cobertura |
| React Testing Library | Pruebas de componentes |
| Cypress | Pruebas end-to-end |
| Istanbul / NYC | Cobertura de pruebas E2E |
| ESLint | Análisis estático |

## 3. Organización del proyecto

```text
lecturas-para-todos/
├── cypress/
│   └── e2e/
│       ├── catalogo.cy.js
│       ├── errores.cy.js
│       ├── navegacion.cy.js
│       └── usuarios.cy.js
├── evidencias/
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── __tests__/
│   ├── mocks/
│   ├── pages/
│   │   ├── Inicio.jsx
│   │   ├── Catalogo.jsx
│   │   └── Usuarios.jsx
│   ├── services/
│   │   ├── apiClient.js
│   │   ├── librosService.js
│   │   └── bibliotecaService.js
│   ├── store/
│   │   ├── bibliotecaSlice.js
│   │   ├── filtrosSlice.js
│   │   └── store.js
│   ├── utils/
│   │   └── catalogo.js
│   ├── App.jsx
│   └── main.jsx
├── babel.config.cjs
├── cypress.config.js
├── eslint.config.js
├── jest.config.cjs
├── package-lock.json
├── package.json
└── vite.config.js
```

**Responsabilidades:** `pages` contiene las vistas; `services` centraliza las consultas; `store` administra el estado Redux; `mocks` define respuestas REST/GraphQL; `utils` prepara datos; `__tests__` incluye pruebas unitarias y de integración; `cypress/e2e` contiene las pruebas de extremo a extremo; `evidencias` conserva las capturas de respaldo.

## 4. Integración de servicios

### REST

- Endpoint: **`GET /api/libros`**.
- Permite obtener el catálogo y sus datos de disponibilidad.

### GraphQL

- Endpoint: **`POST /graphql`**.
- Consulta **`ConsultarBiblioteca`**, utilizada para recuperar información bibliotecaria de usuarios y préstamos.

### MSW y manejo de errores

MSW intercepta solicitudes durante el desarrollo y proporciona respuestas controladas sin depender de un servidor externo. Las pruebas incluyen escenarios de errores REST HTTP 503 y respuestas fallidas de GraphQL.

El cliente HTTP centralizado contempla **8 segundos de tiempo máximo**, errores 404 y 5xx, fallos de conexión y respuestas JSON inválidas. La interfaz muestra mensajes comprensibles en español y permite **reintentar** las consultas.

## 5. Requisitos e instalación

Entorno utilizado para verificar el proyecto: **Windows**, **Node.js 24.21.0**, **PowerShell** y **Google Chrome**.

Se requiere Node.js y npm instalados. Abrir una terminal PowerShell en la raíz del proyecto y ejecutar:

```powershell
npm.cmd ci
```

Para iniciar el servidor de desarrollo:

```powershell
npm.cmd run dev
```

Abrir **http://localhost:5173/** en el navegador. Para las pruebas Cypress es necesario dejar el servidor Vite funcionando en una terminal independiente.

## 6. Calidad y pruebas

### ESLint

```powershell
npm.cmd run lint
```

**Última verificación:** 0 errores y 0 advertencias.

### Jest y React Testing Library

```powershell
npm.cmd run test:coverage
```

| Indicador | Resultado verificado |
|---|---:|
| Suites | 11/11 aprobadas |
| Pruebas | 70/70 aprobadas |
| Sentencias | 99,37 % |
| Ramas | 95,79 % |
| Funciones | 100 % |
| Líneas | 99,36 % |

### Cypress E2E

Con Vite ejecutándose en otra terminal:

```powershell
npx.cmd cypress run --browser chrome
```

| Suite | Resultado verificado |
|---|---:|
| Catálogo | 5/5 |
| Errores y recuperación | 2/2 |
| Navegación | 4/4 |
| Usuarios y préstamos | 5/5 |
| **Total** | **16/16** |

Las pruebas verifican navegación, catálogo, filtros, usuarios y préstamos, presentación móvil y recuperación de errores de servicios.

### Cobertura E2E con Istanbul y NYC

Iniciar la aplicación con cobertura habilitada en PowerShell:

```powershell
$env:COVERAGE = "true"
npm.cmd run dev
```

Desde otra terminal:

```powershell
npx.cmd cypress run --browser chrome
npx.cmd nyc report --reporter=text --reporter=html --report-dir=coverage-e2e
```

| Indicador | Resultado verificado |
|---|---:|
| Sentencias | 91,13 % |
| Ramas | 80,21 % |
| Funciones | 93,22 % |
| Líneas | 90,96 % |

El informe HTML se genera en `coverage-e2e/index.html`. Las carpetas de cobertura son regenerables y están excluidas de Git.

## 7. Compilación de producción

```powershell
npm.cmd run build
```

El resultado se crea en `dist/`. La última compilación finalizó correctamente con **273 módulos transformados**. Vite informó una advertencia por tamaño del paquete JavaScript; no impide la compilación y puede abordarse posteriormente con división de código.


## 8. Evidencias

La carpeta `evidencias/` contiene capturas de respaldo de:

- Inicio, catálogo, filtros y usuarios en escritorio.
- Inicio, catálogo y usuarios en dispositivos móviles.
- Préstamos activos y devueltos.
- Ejecución y cobertura de Jest.
- Ejecución y cobertura de Cypress.
- Análisis ESLint sin errores.
- Compilación de producción con Vite.

---

**Asignatura:** Desarrollo Frontend II (PFY2202)  
**Actividad:** Evaluación Final Transversal, Semana 9  
**Proyecto:** Lecturas para Todos
