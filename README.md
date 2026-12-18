# Bootstrap vs Tailwind

Web con Express y EJS maquetada dos veces (header, listado de tarjetas y footer): una con Bootstrap y otra con Tailwind. Ambas reciben los mismos datos de `club.json`.

CSS propio escrito: 0 líneas.

## Cómo arrancar

1. Instalar dependencias: `npm install`
2. Arrancar el servidor: `npm start`
3. Abrir en el navegador:
   - http://localhost:3000/bootstrap
   - http://localhost:3000/tailwind

## Comparativa
Con bootstrap es mucho más rápido y cómodo levantar la estructura base usando componentes ya listos, con menos clases y resultados directos. Con tailwind hay más control para igualar diseños a lo que se busca, aunque esto es a costa de un HTML más largo y confuso. Los componentes vienen ya hechos mientras que las clases dan el diseño en partes pequeñas, dando más libertad a cambio de más dificultad. 