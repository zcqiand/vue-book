# Vue von den Grundlagen bis zur Projektpraxis - Codelistings

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | Deutsch | [Español](README.es.md)

## Über dieses Buch

*Vue von den Grundlagen bis zur Projektpraxis* ist ein systematisches Lehrbuch für Einsteiger ohne Vorkenntnisse, durchgehend auf Vue 3.5.x + TypeScript 5.x festgelegt: Mit der Composition API + `<script setup>` als bevorzugtem Paradigma führt es Sie von der ersten Codezeile bis zu zwei unternehmensgerechten Produktionsprojekten. Der Engineering-Stack deckt alles aus einer Hand ab: Vite 6 für den Build, Vue Router 4 für das Routing, Pinia für das State-Management, Tailwind CSS 4 für das Styling, Vitest + Vue Test Utils für Tests und Nuxt 3 für SSR/SSG.

Die 42 Kapitel verteilen sich auf vier Teile: Der Grundlagenteil ergänzt die ES6+-Vorkenntnisse und baut das mentale Modell der Reaktivität auf; der Fortgeschrittenenteil erklärt Komponenten, Slots, Composables und die TypeScript-Integration gründlich; der Teil zu übergreifenden Fähigkeiten behandelt Routing, die Auswahl der State-Lösung, Formulare und Tests; der Praxisteil liefert zwei unabhängige Enterprise-Projekte vollständig aus – ein Laborinformationsmanagementsystem (LIMS) und ein SaaS-System für einheitliches Identitätsmanagement – einschließlich SSO-Authentifizierung, RBAC-Berechtigungen und Prozess-Zustandsmaschinen. Die Options API wird nur kurz als Vergleich und zum Lesen alten Codes vorgestellt; Leserinnen und Leser stehen von Anfang an auf dem richtigen Paradigma nach dem Support-Ende von Vue 2.

Wenn Sie grundlegende HTML/CSS-Kenntnisse und etwas JavaScript-Erfahrung haben und Vue systematisch lernen sowie eigenständig Enterprise-Anwendungen entwickeln möchten, ist dieses Buch für Sie geeignet: Berufseinsteiger, die vor dem Einstieg in eine Frontend-Position stehen oder gerade umsteigen, Backend- und Mobile-Entwickler, die ihre Vue-Kenntnisse ergänzen müssen, Studierende und Schulungsteilnehmende sowie Bestandsentwickler, die alte Vue-2-Projekte pflegen und auf Vue 3 migrieren müssen.

## Merkmale dieses Buchs

**Erstens: am Paradigmenwechsel orientiert.** Durchgehend ist die Composition API + `<script setup>` das bevorzugte Paradigma; die Abwägungen gegenüber der Options API werden klar erklärt, damit Leserinnen und Leser das nicht mehr gepflegte Vue-2-Paradigma hinter sich lassen und nicht zwischen zwei Schreibweisen schwanken.

**Zweitens: entscheidungsorientiert.** `ref` vs `reactive`, Pinia vs Komponentenstatus vs `provide/inject`, `computed` vs `method`, `watch` vs `watchEffect`, CSR vs SSR/Nuxt – zu jedem technischen Punkt gibt es Einsatzszenarien und Auswahlgründe, sodass ein übertragbarer Entscheidungsrahmen für Technologiewahl entsteht.

**Drittens: TypeScript durchgehend.** TypeScript ist kein Anhangskapitel, sondern durchzieht nach der Integration den Code jedes folgenden Kapitels; Generics bei `defineProps` und die Typprüfung mit `vue-tsc` werden zur täglichen Ingenieurpraxis.

**Viertens: Lernen im Vergleich zweier Stacks.** Die zwei Enterprise-Projekte übernehmen dieselben fachlichen Anforderungen und API-Verträge wie der Schwesterband *React von den Grundlagen bis zur Projektpraxis*; Frontend-Architektur und Komplexität des Produktionscodes sind vollständig gleichwertig, sodass sich beide Stacks vergleichend lernen lassen.

## Fall-Repositories

| Repository | Beschreibung |
| :--- | :--- |
| [lab-management-system-vue](https://github.com/zcqiand/lab-management-system-vue) @ v0.3.40-20260925 | Vue 3.5 + TypeScript 5.7 + Vite 6 Projekt, Pinia 2 für das State-Management, @tanstack/vue-query als Datenschicht, ein von orval generierter API-Client, Oberfläche mit shadcn-vue (Reka UI) + Tailwind v4 |
| [saas-identity-platform-vue](https://github.com/zcqiand/saas-identity-platform-vue) @ v0.3.55-20260925 | Vue 3.5 + TypeScript 5.7 + Vite 6 Projekt, Pinia 2 für das State-Management, @tanstack/vue-query als Datenschicht, ein von orval (vue-query-Plugin) generierter API-Client, Oberfläche mit shadcn-vue (Reka UI) + Tailwind v4 |

> Die begleitenden Fall-Repositories sind eigenständig lauffähige Projekte mit eingefrorenen Tags, vollständigen Tests und CI – klonen und sofort starten.

## Zu den Codelistings

Alle Codelistings des Buchs sind in diesem Verzeichnis gesammelt und entsprechen den Überschriftenblöcken „代码清单 N-M“ (Listing N-M) im Manuskript.

### Laufzeitumgebung

```bash
# Die Codelistings in diesem Repo sind .vue/.ts-Snippets; erforderlich sind Node.js 20 LTS und npm. Empfohlen: ein Projekt mit dem create-vue-Scaffold anlegen und darin ausführen
npm create vue@latest my-app
cd my-app
npm install
# Die passenden Codelisting-Dateien aus dem src/ dieses Repos nach src/ kopieren und dann den Dev-Server starten, um das Ergebnis zu sehen
npm run dev
```

### Verzeichnisstruktur

```
src/
├── 代码清单1-* … 代码清单42-*   # Kapitel 1-42, insgesamt 413 Listing-Dateien (Benennung „代码清单N-M_ 描述.扩展名“, d. h. ListingN-M_description.ext)
└── extracted_code_manifest.json   # Index aller Listings (title/lang/chapter_file/line/extracted_file/source)
```
