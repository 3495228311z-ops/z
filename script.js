const notes = [
  {
    title: "量子力学：薛定谔方程",
    category: "quantum",
    tag: "Quantum Mechanics",
    summary: "整理定态薛定谔方程、波函数归一化、边界条件与一维势阱模型。",
    points: ["时间相关与定态形式", "物理可观测量与算符", "一维无限深势阱例题"]
  },
  {
    title: "量子力学：角动量与自旋",
    category: "quantum",
    tag: "Quantum Mechanics",
    summary: "记录角动量对易关系、升降算符、自旋 1/2 系统与泡利矩阵。",
    points: ["角动量本征值问题", "泡利矩阵", "自旋测量概率"]
  },
  {
    title: "热力学：四大定律与状态函数",
    category: "thermo",
    tag: "Thermodynamics",
    summary: "从热平衡、内能、熵与绝对零度出发，建立热力学基本框架。",
    points: ["热力学第一定律", "熵增原理", "自由能判据"]
  },
  {
    title: "热力学：相变与临界现象",
    category: "thermo",
    tag: "Thermodynamics",
    summary: "归纳一级相变、二级相变、克拉珀龙方程与临界点附近的物理图像。",
    points: ["相图阅读", "潜热与相平衡", "临界指数入门"]
  },
  {
    title: "电磁学：麦克斯韦方程组",
    category: "em",
    tag: "Electromagnetism",
    summary: "系统整理微分形式、积分形式、边界条件及其物理含义。",
    points: ["高斯定律", "法拉第电磁感应", "位移电流与电磁波"]
  },
  {
    title: "电磁学：镜像法与边值问题",
    category: "em",
    tag: "Electromagnetism",
    summary: "面向习题整理导体平面、球面镜像法与势函数构造思路。",
    points: ["唯一性定理", "镜像电荷构造", "边界条件验证"]
  },
  {
    title: "主动隔振：开环与闭环 Bode 分析",
    category: "control",
    tag: "Control Simulation",
    summary: "围绕主动反馈隔振系统，整理增益裕度、相位裕度与噪声抑制效率。",
    points: ["开环传递函数", "闭环抑制效率", "相位裕度与稳定性"]
  },
  {
    title: "MATLAB/Simulink：控制回路仿真记录",
    category: "control",
    tag: "Control Simulation",
    summary: "记录参数建模、滤波器设计、阶跃响应与频域指标对比。",
    points: ["传递函数建模", "滤波器参数选择", "阶跃响应评估"]
  }
];

const categoryName = {
  quantum: "量子力学",
  thermo: "热力学",
  em: "电磁学",
  control: "控制仿真"
};

const noteGrid = document.querySelector("#noteGrid");
const reader = document.querySelector("#reader");
const filters = document.querySelectorAll(".filter");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

function renderNotes(category = "all") {
  const filtered = category === "all" ? notes : notes.filter((note) => note.category === category);
  noteGrid.innerHTML = filtered
    .map(
      (note, index) => `
        <article class="note-card" tabindex="0" role="button" data-index="${notes.indexOf(note)}">
          <span class="tag">${categoryName[note.category]}</span>
          <h3>${note.title}</h3>
          <p>${note.summary}</p>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".note-card").forEach((card) => {
    card.addEventListener("click", () => renderReader(Number(card.dataset.index)));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter") renderReader(Number(card.dataset.index));
    });
  });
}

function renderReader(index) {
  const note = notes[index];
  reader.innerHTML = `
    <p class="reader-label">${note.tag}</p>
    <h3>${note.title}</h3>
    <p>${note.summary}</p>
    <ul>
      ${note.points.map((point) => `<li>${point}</li>`).join("")}
    </ul>
    <p>后续可以把这部分替换为完整 Markdown 笔记、PDF 链接或 LaTeX 推导。</p>
  `;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderNotes(button.dataset.category);
  });
});

renderNotes();
