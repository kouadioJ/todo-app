import { displayOrder } from "./tasks.js";
import { renderList } from "./ui.js";

const tasks = [
  { id: "1", text: "Acheter du lait", completed: false, rank: 1 },
  { id: "2", text: "Envoyer le rapport", completed: true, rank: 2 },
  { id: "3", text: "Réserver la salle", completed: false, rank: 3 },
  { id: "4", text: "Relire le contrat", completed: true, rank: 4 },
  { id: "5", text: "Planifier le rendez-vous", completed: false, rank: 5 },
];

const container = document.getElementById("task-list-container");
renderList(container, displayOrder(tasks));
