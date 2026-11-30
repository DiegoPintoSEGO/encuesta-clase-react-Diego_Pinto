# Encuesta de la clase · Laboratorio 1

Interfaz de la Encuesta de la clase hecha con React y Vite: registro, preguntas y administración. Todavía no tiene estado: los formularios se ven pero no guardan nada.

![Las tres pantallas de la encuesta con la consola abierta](docs/capturas/Lab1_Pinto_Diego.png)

**Autor:** Diego Pinto

## Cómo ejecutarlo

Requisitos: Node 22 LTS o superior.

```bash
git clone https://github.com/DiegoPintoSEGO/encuesta-clase-react-Diego_Pinto.git
cd encuesta-clase-react-Diego_Pinto
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente http://localhost:5173/).

## Estructura

```
src/
├── main.jsx          monta <App /> en #root
├── App.jsx           las tres pantallas, cada una dentro de un Panel
├── index.css
├── data/
│   └── questions.js  las 3 preguntas de prueba
└── components/
    ├── Header.jsx
    ├── Footer.jsx
    ├── Panel.jsx               contenedor con children (section + h2)
    ├── RegisterForm.jsx        nombre, correo y carrera
    ├── QuestionCard.jsx        fieldset + legend + «Pregunta N de M»; opciones por children
    ├── ChoiceOption.jsx        un radio con su texto
    ├── TextAnswer.jsx          un textarea con nombre accesible
    └── AdminQuestionForm.jsx   formulario para agregar preguntas
```

## Declaración de uso de IA

- **Herramienta:** Claude (Anthropic).
- **Qué le pedí:** La inteligencia artificial fue de gran ayuda en varios puntos de este laboratorio. Primeramente, ayudó a aclarar cuál fue el objetivo del trabajo, a guiar con dudas al momento de la codificación de cada componente y, finalmente, con la comprobación de las DevTools y la solución de los errores.
- **Qué cambié o revisé yo:** En lo personal, yo realicé la codificación de la mayoría de los componentes, aunque igual la IA fue de ayuda cuando existían dudas o no se podía continuar. Igualmente, el proceso de pruebas se realizó por mi persona y se validó con la IA. Se realizaron correcciones en archivos puntuales que presentaban errores o que no mostraban lo que se esperaba.