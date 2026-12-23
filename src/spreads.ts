export interface Spread {
  id: string;
  name: string;
  positions: { name: string; meaning: string }[];
  /** [column, row] of each position, in half-card rows. Defaults to a single row. */
  layout?: [number, number][];
}

export const spreads: Spread[] = [
  {
    id: "una-carta",
    name: "Una carta",
    positions: [
      { name: "Tu carta", meaning: "Una mirada de conjunto a tu pregunta. También puede leerse como un sí o un no." },
    ],
  },
  {
    id: "pasado-presente-futuro",
    name: "Pasado, presente y futuro",
    positions: [
      { name: "Pasado", meaning: "Lo vivido que todavía influye en ti." },
      { name: "Presente", meaning: "Tu manera de encarar lo que ocurre ahora." },
      { name: "Futuro", meaning: "Un desenlace posible." },
    ],
  },
  {
    id: "tres-opciones",
    name: "Tres opciones",
    positions: [
      { name: "Opción 1", meaning: "Lo que trae el primer camino." },
      { name: "Opción 2", meaning: "Lo que trae el segundo camino." },
      { name: "Opción 3", meaning: "Lo que trae el tercer camino." },
    ],
  },
  {
    id: "relacion",
    name: "Tú, la otra persona y la relación",
    positions: [
      { name: "Tú", meaning: "Cómo estás tú en este vínculo." },
      { name: "La otra persona", meaning: "Cómo está la otra parte." },
      { name: "Vuestra relación", meaning: "Lo que hay entre vosotros." },
    ],
  },
  {
    id: "pros-contras",
    name: "Pros, contras y resultado",
    positions: [
      { name: "Pros", meaning: "Lo que juega a tu favor." },
      { name: "Contras", meaning: "Lo que juega en tu contra." },
      { name: "Resultado", meaning: "Un desenlace posible." },
    ],
  },
  {
    id: "cruz-celta",
    name: "La cruz celta",
    layout: [[2, 3], [2, 5], [1, 4], [3, 4], [2, 1], [2, 7], [4, 7], [4, 5], [4, 3], [4, 1]],
    positions: [
      { name: "Tú", meaning: "Cómo te sientes y cómo actúas ahora mismo." },
      { name: "Desafíos", meaning: "El reto que tienes delante. No tiene por qué ser malo, pero hay que afrontarlo para avanzar." },
      { name: "Pasado", meaning: "Asuntos de antes que siguen pesando en tu vida." },
      { name: "Futuro", meaning: "Lo que puede pasar pronto si no intentas cambiar el rumbo." },
      { name: "Encima", meaning: "Lo que tienes en mente: tus metas y cómo quieres que se resuelva la situación." },
      { name: "Abajo", meaning: "Lo inconsciente, quizá la raíz de tus retos. Puede sorprenderte." },
      { name: "Influencia interna", meaning: "Lo que sí está en tus manos. Un consejo sobre qué hacer a tu favor." },
      { name: "Influencia externa", meaning: "Personas o cosas fuera de tu control que alimentan tus retos." },
      { name: "Esperanzas y temores", meaning: "Lo que deseas y lo que temes, que a veces es lo mismo." },
      { name: "Resultado", meaning: "Resume las demás cartas: adónde llegas si sigues igual. Vuelve a mirarlas a la luz de esta." },
    ],
  },
];
