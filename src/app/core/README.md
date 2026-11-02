# Core

Código transversal del proyecto: modelos, servicios, guard e interceptor.

- `models/` — interfaces de los datos tal como los usan las pantallas.
- `services/` — llamadas al backend en `http://localhost:8080`.
- `guards/` — `authGuard`, protege las rutas del admin.
- `interceptors/` — `authInterceptor`, agrega el token y maneja 401/403.
