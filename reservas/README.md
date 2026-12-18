# Demo de reservas
Prototipo de práctica independiente de la empresa Cabañas Sidharta; creado con asistencia de IA. No usa datos reales ni infraestructura privada.
- React 18 (CDN), TypeScript (app.ts; app.js contiene la versión sin tipos), IndexedDB local; CRUD, filtros, validación y prevención de solapamientos. No hay servidor ni autenticación.
- Consulta opcional a Open-Meteo con coordenadas fijas de Bariloche; no comunica datos de huéspedes.
- GitHub Pages sirve index.html. Se necesita conexión para cargar React inicialmente y consultar clima; los datos de reservas quedan solo en el navegador.
- Para regenerar app.js con Node 24: `node -e 'const fs=require("node:fs");fs.writeFileSync("app.js",require("node:module").stripTypeScriptTypes(fs.readFileSync("app.ts","utf8"),{mode:"strip"}))'`
- Validar lógica: `node --test validation.test.mjs`. No se debe introducir información real.
