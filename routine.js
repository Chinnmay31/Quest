(() => {
  const root = document.createElement("section");
  root.innerHTML = `
    <div class="section-head">
      <h2>Daily Routine</h2>
      <span class="small">Permanent quests</span>
    </div>
    <section class="panel">
      <form id="routineForm">
        <input id="routineTitle"
          maxlength="90"
          placeholder="Add a daily routine task..."
          required>
        <div class="add-row">
          <select id="routineXP">
            <option value="10">Easy · 10 XP</option>
            <option value="20" selected>Normal · 20 XP</option>
            <option value="35">Hard · 35 XP</option>
            <option value="50">Boss · 50 XP</option>
          </select>
          <button class="primary" type="submit">
            + Add routine
          </button>
        </div>
      </form>
      <div class="notice">
        Routine quests refresh daily. Their earned XP is permanent.
      </div>
      <div id="routineList" class="quest-list"
        style="margin-top:14px"></div>
    </section>
  `;
  const target = document.querySelector(".shell");
  const questsHeading = [...target.querySelectorAll(".section-head")]
    .find(el => el.querySelector("h2")?.textContent === "Today's quests");
  target.insertBefore(root, questsHeading);
  const form = root.querySelector("#routineForm");
  const titleInput = root.querySelector("#routineTitle");
  const xpInput = root.querySelector("#routineXP");
  const list = root.querySelector("#routineList");
  function renderRoutines(){
    list.innerHTML = "";
    const routines = window.QUESTOS.getRoutines();
    if(!routines.length){
      list.innerHTML =
        '<div class="empty">No permanent routines yet.</div>';
      return;
    }
    routines.forEach(routine => {
      const row = document.createElement("div");
      row.className = "quest";
      const main = document.createElement("div");
      main.className = "quest-main";
      const name = document.createElement("div");
      name.className = "quest-title";
      name.textContent = routine.title;
      const meta = document.createElement("div");
      meta.className = "quest-meta";
      meta.textContent = routine.difficulty + " · Repeats daily";
      main.append(name, meta);
      const reward = document.createElement("div");
      reward.className = "reward";
      reward.textContent = "+" + routine.xp + " XP";
      const remove = document.createElement("button");
      remove.className = "delete";
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Remove routine");
      remove.addEventListener("click", () => {
        if(confirm("Remove this routine permanently?")) {
          window.QUESTOS.removeRoutine(routine.id);
          renderRoutines();
        }
      });
      row.append(main, reward, remove);
      list.append(row);
    });
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    const title = titleInput.value.trim();
    const xp = Number(xpInput.value);
    if(!title) return;
    window.QUESTOS.addRoutine(title, xp);
    titleInput.value = "";
    renderRoutines();
  });
  renderRoutines();
})();
