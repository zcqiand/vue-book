# Vue de cero a la práctica de proyectos - Listados de código

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Deutsch](README.de.md) | Español

## Sobre este libro

*Vue de cero a la práctica de proyectos* es un tutorial sistemático desde cero, fijado en todo momento en Vue 3.5.x + TypeScript 5.x: con la Composition API + `<script setup>` como paradigma preferido, te lleva desde la primera línea de código hasta dos proyectos empresariales de nivel de producción. El stack de ingeniería lo cubre todo de una vez: compilación con Vite 6, enrutamiento con Vue Router 4, gestión de estado con Pinia, estilos con Tailwind CSS 4, pruebas con Vitest + Vue Test Utils y SSR/SSG con Nuxt 3.

Los 42 capítulos se organizan en cuatro partes: la parte de fundamentos completa la sintaxis previa de ES6+ y construye el modelo mental de la reactividad; la parte avanzada explica a fondo componentes, slots, composables y la integración con TypeScript; la parte de capacidades integrales cubre enrutamiento, selección de gestión de estado, formularios y pruebas; y la parte de práctica de proyectos entrega por completo dos proyectos empresariales independientes —un sistema de gestión de laboratorio (LIMS) y un sistema SaaS de gestión unificada de identidades—, con autenticación SSO, permisos RBAC y máquinas de estado de procesos. La Options API solo se presenta brevemente como comparación y para leer código antiguo; el lector se sitúa desde el principio en el paradigma correcto tras el fin del soporte de Vue 2.

Si tienes conocimientos básicos de HTML/CSS y algo de experiencia con JavaScript, y quieres aprender Vue de forma sistemática y ser capaz de desarrollar aplicaciones empresariales por tu cuenta, este libro es para ti: personas que están a punto de incorporarse a un puesto de frontend o en plena reconversión profesional, ingenieros de backend y móvil que necesitan completar sus habilidades en Vue, estudiantes y alumnos de formación, y desarrolladores existentes que mantienen proyectos antiguos de Vue 2 y necesitan migrar a Vue 3.

## Características del libro

**Primera, orientado a la migración de paradigma.** A lo largo de todo el libro se adopta la Composition API + `<script setup>` como paradigma preferido y se explican con claridad los compromisos frente a la Options API, para ayudar al lector a salir del paradigma de Vue 2, que ya no recibe mantenimiento, y a no dudar entre las dos formas de escribir.

**Segunda, orientado a la toma de decisiones.** `ref` vs `reactive`, Pinia vs estado de componentes vs `provide/inject`, `computed` vs `method`, `watch` vs `watchEffect`, CSR vs SSR/Nuxt: cada punto técnico incluye escenarios de aplicación y motivos de elección, para construir un marco de decisión transferible para elegir tecnología.

**Tercera, TypeScript de principio a fin.** TypeScript no es un capítulo tipo apéndice, sino que, una vez integrado, atraviesa el código de todos los capítulos posteriores; los genéricos de `defineProps` y la comprobación de tipos con `vue-tsc` se convierten en hábitos cotidianos de ingeniería.

**Cuarta, aprendizaje comparativo de dos stacks.** Los dos proyectos empresariales reutilizan los mismos requisitos de negocio y contratos de API que su volumen hermano *React de cero a la práctica de proyectos*; la arquitectura de frontend y la complejidad del código de nivel de producción son por completo equivalentes, por lo que se pueden estudiar comparando ambos stacks.

## Repositorios de ejemplo

| Repositorio | Descripción |
| :--- | :--- |
| [lab-management-system-vue](https://github.com/zcqiand/lab-management-system-vue) @ v0.3.40-20260925 | Proyecto Vue 3.5 + TypeScript 5.7 + Vite 6, Pinia 2 para la gestión de estado, capa de datos @tanstack/vue-query, cliente API generado por orval, interfaz shadcn-vue (Reka UI) + Tailwind v4 |
| [saas-identity-platform-vue](https://github.com/zcqiand/saas-identity-platform-vue) @ v0.3.55-20260925 | Proyecto Vue 3.5 + TypeScript 5.7 + Vite 6, Pinia 2 para la gestión de estado, capa de datos @tanstack/vue-query, cliente API generado por orval (plugin vue-query), interfaz shadcn-vue (Reka UI) + Tailwind v4 |

> Los repositorios de ejemplo que lo acompañan son proyectos independientes y ejecutables, con tag congelado, pruebas completas y CI: clonar y ejecutar.

## Sobre los listados de código

Todos los listados de código del libro se recogen en este directorio y corresponden a los bloques de título "代码清单 N-M" (Listado N-M) del manuscrito.

### Entorno de ejecución

```bash
# Los listados de este repositorio son fragmentos .vue/.ts; se requieren Node.js 20 LTS y npm. Se recomienda crear un proyecto con el scaffolding create-vue y ejecutarlo allí
npm create vue@latest my-app
cd my-app
npm install
# Copia los archivos de listados correspondientes de src/ de este repositorio en src/ y luego inicia el servidor de desarrollo para ver el resultado
npm run dev
```

### Estructura de directorios

```
src/
├── 代码清单1-* … 代码清单42-*   # Capítulos 1-42, 379 archivos de listados en total (con nombre «代码清单N-M_ 描述.扩展名», es decir, ListingN-M_description.ext)
└── extracted_code_manifest.json   # Índice de todos los listados (title/lang/chapter_file/line/extracted_file/source)
```
