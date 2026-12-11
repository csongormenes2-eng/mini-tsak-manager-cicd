const form = document.querySelector("#task-form");
const list = document.querySelector("#task-list");
const filter = document.querySelector("#filter");
const message = document.querySelector("#message");

document.querySelector("#today").textContent = new Intl.DateTimeFormat("hu-HU", { dateStyle: "long" }).format(new Date());
form.elements.dueDate.value = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

async function request(url, options = {}) {
  const response = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "A művelet nem sikerült.");
  }
  return response.status === 204 ? null : response.json();
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

function labelForStatus(status) {
  return ({ todo: "Teendő", "in-progress": "Folyamatban", done: "Lezárva" })[status] || status;
}

async function loadTasks() {
  try {
    const tasks = await request("/api/tasks");
    document.querySelector("#total-count").textContent = tasks.length;
    document.querySelector("#active-count").textContent = tasks.filter(task => task.status !== "done").length;
    document.querySelector("#done-count").textContent = tasks.filter(task => task.status === "done").length;
    const visible = filter.value === "all" ? tasks : tasks.filter(task => task.status === filter.value);
    list.replaceChildren();
    if (!visible.length) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "Még nincs ilyen feladat. Adj hozzá egyet fent!";
      list.append(empty);
      return;
    }
    for (const task of visible) list.append(createTaskElement(task));
  } catch (error) {
    showMessage(error.message, true);
  }
}

function createTaskElement(task) {
  const article = document.createElement("article");
  article.className = "task";
  const content = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = task.title;
  const description = document.createElement("p");
  description.textContent = task.description || "Nincs leírás.";
  const meta = document.createElement("div");
  meta.className = "meta";
  const due = document.createElement("span");
  due.className = "pill";
  due.textContent = `Határidő: ${new Date(task.dueDate + "T00:00:00").toLocaleDateString("hu-HU")}`;
  const priority = document.createElement("span");
  priority.className = `pill ${task.priority}`;
  priority.textContent = ({ low: "Alacsony", medium: "Közepes", high: "Magas" })[task.priority];
  const status = document.createElement("span");
  status.className = `pill ${task.status === "done" ? "done" : ""}`;
  status.textContent = labelForStatus(task.status);
  meta.append(due, priority, status);
  content.append(title, description, meta);

  const actions = document.createElement("div");
  actions.className = "task-actions";
  const select = document.createElement("select");
  select.setAttribute("aria-label", `Állapot: ${task.title}`);
  for (const [value, label] of Object.entries({ todo: "Teendő", "in-progress": "Folyamatban", done: "Lezárva" })) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    option.selected = value === task.status;
    select.append(option);
  }
  select.addEventListener("change", async () => {
    try {
      await request(`/api/tasks/${task.id}`, { method: "PUT", body: JSON.stringify({ ...task, status: select.value }) });
      await loadTasks();
      showMessage("A feladat állapota frissült.");
    } catch (error) { showMessage(error.message, true); }
  });
  const remove = document.createElement("button");
  remove.className = "delete";
  remove.textContent = "Törlés";
  remove.addEventListener("click", async () => {
    try {
      await request(`/api/tasks/${task.id}`, { method: "DELETE" });
      await loadTasks();
      showMessage("A feladat törölve.");
    } catch (error) { showMessage(error.message, true); }
  });
  actions.append(select, remove);
  article.append(content, actions);
  return article;
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    await request("/api/tasks", { method: "POST", body: JSON.stringify(data) });
    form.elements.title.value = "";
    form.elements.description.value = "";
    await loadTasks();
    showMessage("A feladat sikeresen létrejött.");
  } catch (error) { showMessage(error.message, true); }
});
filter.addEventListener("change", loadTasks);
loadTasks();
