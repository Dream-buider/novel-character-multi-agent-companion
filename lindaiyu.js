const demoShell = document.getElementById("demoShell");
const questionInput = document.getElementById("questionInput");
const startButton = document.getElementById("startButton");
const flowStatus = document.getElementById("flowStatus");
const finalOutput = document.getElementById("finalOutput");
const resultScene = document.getElementById("resultScene");

const stateDialogue = document.getElementById("stateDialogue");
const stateAction = document.getElementById("stateAction");
const stateScene = document.getElementById("stateScene");
const stateDirector = document.getElementById("stateDirector");

const outputDialogue = document.getElementById("outputDialogue");
const outputAction = document.getElementById("outputAction");
const outputScene = document.getElementById("outputScene");
const outputDirector = document.getElementById("outputDirector");

const agentCards = {
  dialogue: document.querySelector('[data-agent="dialogue"]'),
  action: document.querySelector('[data-agent="action"]'),
  scene: document.querySelector('[data-agent="scene"]'),
  director: document.querySelector('[data-agent="director"]'),
};

let isRunning = false;

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function resetCard(key, labelNode) {
  agentCards[key].classList.remove("is-running", "is-done");
  labelNode.textContent = "待命";
}

function resetDemo() {
  demoShell.classList.remove("is-answered");
  flowStatus.textContent = "当前状态：等待启动多智能体协同流程";
  finalOutput.textContent = "点击“开始问答”后，这里将展示总导演整合后的最终回复。";
  resultScene.textContent = "当前场景：潇湘馆·窗边竹影";

  resetCard("dialogue", stateDialogue);
  resetCard("action", stateAction);
  resetCard("scene", stateScene);
  resetCard("director", stateDirector);

  outputDialogue.textContent = "输出：等待任务分发。";
  outputAction.textContent = "输出：等待任务分发。";
  outputScene.textContent = "输出：等待任务分发。";
  outputDirector.textContent = "输出：等待任务分发。";
}

function setAgentState(key, labelNode, label, status) {
  const card = agentCards[key];
  card.classList.remove("is-running", "is-done");
  if (status) {
    card.classList.add(status);
  }
  labelNode.textContent = label;
}

function buildResult(question) {
  const normalized = question.trim() || "你为何今日又似有心事？";

  return {
    dialogue: `输出：围绕“${normalized}”生成黛玉式回应，语气偏轻、含蓄、带淡愁。`,
    action: "输出：识别为低头沉思、指尖轻触书页、语气轻缓。",
    scene: "输出：生成潇湘馆细雨、窗边竹影、案上书卷的场景氛围。",
    director: "输出：整合角色语气、动作和场景，形成最终沉浸式陪伴回复。",
    final: "花谢花飞飞满天，红消香断有谁怜。许是雨声太冷，也扰了心绪。若你肯静静坐片刻，便同我听这窗外竹声，也算有人相陪。",
    sceneText: "当前场景：潇湘馆·细雨竹影",
  };
}

async function runDemo() {
  if (isRunning) {
    return;
  }

  isRunning = true;
  startButton.disabled = true;
  startButton.textContent = "运行中...";
  resetDemo();

  const result = buildResult(questionInput.value);

  flowStatus.textContent = "当前状态：已启动多智能体协同流程，当前仍保持默认态界面";

  setAgentState("dialogue", stateDialogue, "运行中", "is-running");
  flowStatus.textContent = "当前状态：Agent 1 角色对话师正在生成角色回复";
  outputDialogue.textContent = "输出：正在根据林黛玉性格生成回应...";
  await wait(900);
  outputDialogue.textContent = result.dialogue;
  setAgentState("dialogue", stateDialogue, "已完成", "is-done");

  setAgentState("action", stateAction, "运行中", "is-running");
  flowStatus.textContent = "当前状态：Agent 2 动作分析师正在识别动作与情绪";
  outputAction.textContent = "输出：正在分析当前动作状态...";
  await wait(900);
  outputAction.textContent = result.action;
  setAgentState("action", stateAction, "已完成", "is-done");

  setAgentState("scene", stateScene, "运行中", "is-running");
  flowStatus.textContent = "当前状态：Agent 3 场景生成师正在生成场景氛围";
  outputScene.textContent = "输出：正在匹配作品背景与场景素材...";
  await wait(900);
  outputScene.textContent = result.scene;
  setAgentState("scene", stateScene, "已完成", "is-done");
  resultScene.textContent = result.sceneText;

  setAgentState("director", stateDirector, "运行中", "is-running");
  flowStatus.textContent = "当前状态：Agent 4 总导演正在整合前三位智能体结果";
  outputDirector.textContent = "输出：正在汇总最终陪伴式回复...";
  await wait(900);
  outputDirector.textContent = result.director;
  setAgentState("director", stateDirector, "已完成", "is-done");

  finalOutput.textContent = result.final;
  flowStatus.textContent = "当前状态：总导演整合完成，正在切换到问答后状态";
  await wait(450);
  demoShell.classList.add("is-answered");
  await wait(500);
  flowStatus.textContent = "当前状态：四个智能体协同完成，已生成最终展示结果";

  startButton.disabled = false;
  startButton.textContent = "重新演示";
  isRunning = false;
}

resetDemo();
startButton.addEventListener("click", runDemo);

if (new URLSearchParams(window.location.search).get("autostart") === "1") {
  window.setTimeout(() => {
    runDemo();
  }, 160);
}
