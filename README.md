# Volniton | Radar News (SPA)

Esta es una Single Page Application (SPA) desarrollada con React que funciona como un radar de noticias de ciberseguridad y tecnología, consumiendo datos en tiempo real. 

## Tecnologías y Requisitos Cumplidos

* **Librería base:** React (creado con Create React App).
* **Arquitectura:** Codificación modular basada en componentes (`Header`, `NewsList`, `NewsItem`, `Footer`, `CookieBanner`).
* **Consumo de API externa:** Se utilizó la API pública de Hacker News mediante `fetch`, implementando asincronía con `async` y `await`.
* **Uso de Hooks de React:**
  * `useState`: Para manejar el estado de las noticias, el término de búsqueda, la visibilidad del banner y el tema visual.
  * `useEffect`: Para ejecutar el fetch a la API al cargar el componente y para interactuar con el localStorage/cookies.
  * `useMemo`: Implementado en la barra de búsqueda para optimizar el filtrado de noticias y evitar renderizados innecesarios.
* **Almacenamiento Local (Puntos Extra):**
  * `localStorage`: Guarda la preferencia del usuario sobre el Modo Oscuro/Claro.
  * `Cookies`: Registra la aceptación de los términos de privacidad por 7 días.

## Instrucciones de ejecución

1. Clonar el repositorio.
2. Abrir la terminal en el directorio del proyecto y ejecutar `npm install` para instalar las dependencias.
3. Ejecutar `npm start` (o `npm run dev`) para levantar el servidor local.