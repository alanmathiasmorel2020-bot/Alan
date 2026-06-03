# Taller Multiservicio — demo local

Pequeña aplicación web para gestionar reservas y mostrar servicios de un taller.

Cómo ejecutar localmente:

1. Abrir la carpeta del proyecto en VS Code.
2. Servir con Python 3 (desde la raíz del proyecto):

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

O usar Live Server (extensión de VS Code) o `npx http-server`.

El sistema guarda las reservas en `localStorage` del navegador (demo). Puedes expandirlo conectando un backend.
