
(() => {
  const style = document.createElement("style");

  style.textContent = `
    body.superboss-open {
      overflow: hidden;
    }

    #superBossOpen {
      position: fixed;
      z-index: 50;
      right: 16px;
      bottom: 22px;
      border: 1px solid #853b4b;
      border-radius: 999px;
      padding: 12px 17px;
      background: linear-gradient(135deg,#681d31,#351421);
      color: #ffe3e7;
      font-weight: 800;
      box-shadow: 0 8px 28px #0009;
    }

    #superBossScreen {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 100;
      overflow-y: auto;
      overscroll-behavior: contain;
      background:
        radial-gradient(ellipse at 80% -10%,#542334 0,transparent 45%),
        #100b12;
      color: #fff0f2;
      padding: 20px 16px 40px;
    }

    #superBossScreen.active {
      display: block;
    }

    .sb-shell {
      width: min(760px,100%);
      margin: 0 auto;
    }

    .sb-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 24px;
    }

    .sb-back {
      border: 1px solid #713747;
      background: #29151e;
      color: #ffdce2;
      border-radius: 12px;
      padding: 10px 14px;
    }

    .sb-hero {
      border: 1px solid #793849;
      border-radius: 22px;
      padding: 22px;
      background: linear-gradient(140deg,#421725,#24121d 70%,#311723);
      box-shadow: 0 16px 45px #0007;
      margin-bottom: 22px;
    }

    .sb-eyebrow {
      color: #e7a3af;
      font-size: 10px;
      letter-spacing: .2em;
      font-weight: 800;
    }

    .sb-title {
      color: #ffb0bc;
      font-size: 30px;
      font-weight: 900;
      margin: 8px 0;
      letter-spacing: -.04em;
    }

    .sb-description {
      color: #d5aab2;
      font-size: 12px;
      line-height: 1.6;
    }

    .sb-panel {
      background: #1c121a;
      border: 1px solid #4b2936;
      border-radius: 18px;
      padding: 15px;
      margin-bottom: 18px;
    }

    .sb-panel h2 {
      font-size: 16px;
      margin: 0 0 14px;
      color: #ffe2e6;
    }

    .sb-panel input {
      width: 100%;
      background: #110d13;
      color: #fff0f2;
      border: 1px solid #633344;
      border-radius: 12px;
      padding: 13px;
      margin-bottom: 9px;
      outline: none;
    }

    .sb-panel input:focus {
      border-color: #ef8296;
      box-shadow: 0 0 0 3px #ef829622;
    }

    .sb-add-row {
      display: flex;
      gap: 9px;
    }

    .sb-add-row input {
      flex: 1;
      min-width: 0;
      margin: 0;
    }

    .sb-add {
      border: 0;
      border-radius: 12px;
      padding: 12px 15px;
      background: linear-gradient(135deg,#ff9aaa,#d94e6b);
      color: #270b13;
      font-weight: 900;
      white-space: nowrap;
    }

    .sb-note {
      color: #b9949d;
      font-size: 11px;
      line-height: 1.5;
      margin-top: 10px;
    }

    .sb-list {
      display: grid;
      gap: 10px;
    }

    .sb-quest {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 13px;
      border: 1px solid #653243;
      background: linear-gradient(120deg,#29151f,#20131b);
      border-radius: 15px;
    }

    .sb-quest.completed {
      opacity: .65;
      border-color: #57404a;
    }

    .sb-quest-main {
      flex: 1;
      min-width: 0;
    }

    .sb-quest-name {
      font-size: 13px;
      font-weight: 750;
      overflow-wrap: anywhere;
    }

    .sb-quest.completed .sb-quest-name {
      text-decoration: line-through;
      color: #c09ba3;
    }

    .sb-quest-meta {
      color: #c49aa4;
      font-size: 10px;
      margin-top: 5px;
    }

    .sb-reward {
      color: #ff9eae;
      font-weight: 900;
      font-size: 12px;
      white-space: nowrap;
    }

    .sb-complete {
      border: 0;
      border-radius: 10px;
      padding: 9px 10px;
      background: #8e3048;
      color: white;
      font-size: 11px;
      font-weight: 800;
    }

    .sb-complete:disabled {
      background: #3b3037;
      color: #c7aeb5;
    }

    .sb-delete {
      border: 0;
      background: transparent;
      color: #bd8995;
      font-size: 18px;
      padding: 4px;
    }

    .sb-empty {
      text-align: center;
      color: #bd9ba3;
      padding: 25px 10px;
      font-size: 13px;
    }

    .sb-footer {
      text-align: center;
      color: #92727c;
      font-size: 10px;
      margin-top: 24px;
    }

    @media(max-width:420px) {
      .sb-add-row {
        flex-direction: column;
      }

      .sb-quest {
        flex-wrap: wrap;
      }
    }
  `;

  document.head.appendChild(style);

  const openButton = document.createElement("button");
  openButton.id = "superBossOpen";
  openButton.type = "button";
  openButton.textContent = "⚔ Major Quests";

  const screen = document.createElement("section");
  screen.id = "superBossScreen";

  screen.innerHTML = `
    <div class="sb-shell">

      <header class="sb-header">
        <div>
          <div class="sb-eyebrow">QUEST OS · MAIN CAMPAIGN</div>
          <div style="font-size:13px;color:#d6aab3;margin-top:4px">
            Your greatest challenges
          </div>
        </div>

        <button class="sb-back" id="sbBack" type="button">
          ← Main screen
        </button>
      </header>

      <section class="sb-hero">
        <div class="sb-eyebrow">ONE-TIME CHALLENGES</div>
        <div class="sb-title">⚔ SUPER BOSS</div>
        <div class="sb-description">
          These are not ordinary daily quests.
          Set a major objective, choose its XP reward,
          and defeat it once. Your earned XP is permanent.
        </div>
      </section>

      <section class="sb-panel">
        <h2>Post a Major Quest</h2>

        <form id="sbForm">
          <input
            id="sbTitle"
            maxlength="120"
            placeholder="What is your major quest?"
            autocomplete="off"
            required
          >

          <div class="sb-add-row">
            <input
              id="sbXP"
              type="number"
              min="1"
              max="10000"
              step="1"
              value="500"
              placeholder="XP reward"
              required
            >

            <button class="sb-add" type="submit">
              + Create Quest
            </button>
          </div>
        </form>

        <div class="sb-note">
          Custom reward: 1 to 10,000 XP.
          Each major quest can award XP only once.
        </div>
      </section>

      <div class="sb-eyebrow" style="margin:22px 2px 12px">
        YOUR MAJOR QUESTS
      </div>

      <section class="sb-list" id="sbList"></section>

      <div class="sb-footer">
        SUPER BOSS · NO RESET · NO SECOND ATTEMPTS
      </div>

    </div>
  `;

  document.body.append(openButton, screen);

  const $ = id => document.getElementById(id);
  const list = $("sbList");

  function openScreen(){
    screen.classList.add("active");
    document.body.classList.add("superboss-open");
    render();
  }

  function closeScreen(){
    screen.classList.remove("active");
    document.body.classList.remove("superboss-open");
  }

  function render(){
    if(!window.QUESTOS) return;

    const quests = window.QUESTOS.getSuperBossQuests();
    list.innerHTML = "";

    if(!quests.length){
      list.innerHTML = `
        <div class="sb-empty">
          No major quests yet.<br>
          Your main campaign awaits.
        </div>
      `;
      return;
    }

    quests.forEach(quest => {
      const row = document.createElement("article");
      row.className = "sb-quest" + (quest.done ? " completed" : "");

      const main = document.createElement("div");
      main.className = "sb-quest-main";

      const name = document.createElement("div");
      name.className = "sb-quest-name";
      name.textContent = quest.title;

      const meta = document.createElement("div");
      meta.className = "sb-quest-meta";
      meta.textContent = quest.done
        ? "DEFEATED · XP CLAIMED"
        : "MAJOR QUEST · ONE-TIME";

      main.append(name, meta);

      const reward = document.createElement("div");
      reward.className = "sb-reward";
      reward.textContent = "+" + quest.xp.toLocaleString() + " XP";

      const complete = document.createElement("button");
      complete.className = "sb-complete";
      complete.type = "button";
      complete.textContent = quest.done ? "Defeated" : "Complete";
      complete.disabled = quest.done;

      complete.addEventListener("click", () => {
        if(quest.done) return;

        if(confirm("Complete this Major Quest and claim " +
          quest.xp.toLocaleString() + " XP?")){
          window.QUESTOS.completeSuperBoss(quest.id);
          render();
        }
      });

      const remove = document.createElement("button");
      remove.className = "sb-delete";
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Delete major quest");

      remove.addEventListener("click", () => {
        if(confirm("Delete this Major Quest? Any XP already earned will remain.")){
          window.QUESTOS.deleteSuperBoss(quest.id);
          render();
        }
      });

      row.append(main, reward, complete, remove);
      list.append(row);
    });
  }

  $("sbForm").addEventListener("submit", event => {
    event.preventDefault();

    const title = $("sbTitle").value.trim();
    const xp = Number($("sbXP").value);

    if(!title) return;

    if(!Number.isInteger(xp) || xp < 1 || xp > 10000){
      alert("XP must be a whole number between 1 and 10,000.");
      return;
    }

    const added = window.QUESTOS.addSuperBoss(title, xp);

    if(added){
      $("sbTitle").value = "";
      render();
    }
  });

  openButton.addEventListener("click", openScreen);
  $("sbBack").addEventListener("click", closeScreen);

  // Swipe right to open, swipe left to return.
  let startX = 0;
  let startY = 0;

  document.addEventListener("touchstart", event => {
    if(event.touches.length !== 1) return;

    const target = event.target;
    if(target.closest("input,button,select,textarea")) return;

    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, {passive:true});

  document.addEventListener("touchend", event => {
    if(!startX && !startY) return;

    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const dx = endX - startX;
    const dy = endY - startY;

    if(Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.3){
      if(!screen.classList.contains("active") && dx > 0){
        openScreen();
      } else if(screen.classList.contains("active") && dx < 0){
        closeScreen();
      }
    }

    startX = 0;
    startY = 0;
  }, {passive:true});

  render();
})();
        
