# Encuesta de la clase · Laboratorios 1 y 2

Interfaz de la Encuesta de la clase hecha con React y Vite: registro, preguntas y administración. Las respuestas se guardan en el estado de `App` y el encabezado muestra cuántas preguntas llevas.

**Autor:** Diego Pinto

## Capturas

**Laboratorio 2** · la encuesta respondida y el estado de `App` en React DevTools:

![La encuesta con las tres preguntas respondidas y el encabezado «Respondiste 3 de 3 preguntas»](docs/capturas/Lab2_Pinto_Diego_encuesta.png)

![React DevTools, pestaña Components, con App seleccionado y su State desplegado](docs/capturas/Lab2_Pinto_Diego_devtools.png)

**Laboratorio 1** · las tres pantallas, todavía sin estado:

![Las tres pantallas de la encuesta con la consola abierta](docs/capturas/Lab1_Pinto_Diego.png)

## Cómo ejecutarlo

Requisitos: Node 22 LTS o superior.

```bash
git clone https://github.com/DiegoPintoSEGO/encuesta-clase-react-Diego_Pinto.git
cd encuesta-clase-react-Diego_Pinto
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente http://localhost:5173/).

Cada laboratorio entregado tiene su etiqueta: `lab1` y `lab2`.

## Estructura

```
src/
├── main.jsx          monta <App /> en #root
├── App.jsx           guarda answers con useState y compone las tres pantallas
├── index.css
├── data/
│   └── questions.js  las 3 preguntas de prueba
└── components/
    ├── Header.jsx              título y «Respondiste N de 3 preguntas» (aria-live)
    ├── Footer.jsx
    ├── Panel.jsx               section + h2 con id generado por useId; contenido por children
    ├── RegisterForm.jsx        nombre, correo y carrera
    ├── QuestionCard.jsx        fieldset + legend + «Pregunta N de M»; opciones por children
    ├── ChoiceOption.jsx        un radio; recibe checked y avisa con onAnswer
    ├── TextAnswer.jsx          un textarea; recibe value y avisa con onAnswer
    └── AdminQuestionForm.jsx   formulario para agregar preguntas
```

## Cómo fluyen los datos

- `answers` vive solo en `App`, como un objeto `{ idDePregunta: valor }`.
- **Los datos bajan:** cada `ChoiceOption` recibe `checked` y `TextAnswer` recibe `value`, calculados desde `answers`.
- **Los eventos suben:** al responder, la opción llama a `onAnswer(questionId, value)`, que es el `handleAnswer` de `App`.
- El estado se reemplaza, no se modifica: `setAnswers((prev) => ({ ...prev, [questionId]: value }))`.
- El progreso del encabezado es un dato derivado: se calcula de `answers` en cada render.

## Declaración de uso de IA

- **Herramienta:** Claude (Anthropic).
- **Qué le pedí:** Le pedí que me ayudara a entender el objetivo de cada uno de los laboratorios, una guía paso a paso de como se debe realziar la codificación con sus respectivas explicaciones de cada sección
- **Qué cambié o revisé yo:** Se organizo y codificó en base a la explicación, ayuda y guía de la Inteligencia Artificial, se realizaron los respectivos commits, paso por paso, luego se probo cada uno en el navegador analizando los mensajes de la consola. Especificamente se realizó lo siguiente: los mensajes de los manejadores en la consola, el contador del encabezado con un estado inicial de prueba, el borrado de respuestas, el nombre de cada sección en DevTools → Accessibility y el estado de App en React DevTools.