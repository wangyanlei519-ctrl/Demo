const quickEntries = [
  {
    title: "目录管理",
    tag: "报表目录",
    desc: "统一管理报表与目录结构",
  },
  {
    title: "数据源管理",
    tag: "连接",
    desc: "维护数据源连接与权限",
  },
  {
    title: "权限管理",
    tag: "安全",
    desc: "角色、用户与访问控制",
  },
  {
    title: "发布管理",
    tag: "发布",
    desc: "配置发布流程与审批",
  },
  {
    title: "移动端",
    tag: "移动平台",
    desc: "适配移动端展示",
  },
  {
    title: "告警策略",
    tag: "监控",
    desc: "异常监控与通知",
  },
  {
    title: "外部接入",
    tag: "API",
    desc: "第三方系统对接",
  },
  {
    title: "插件中心",
    tag: "扩展",
    desc: "扩展自定义能力",
  },
];

const tasks = [
  { title: "资源迁移", owner: "平台运营", status: "处理中" },
  { title: "用户同步", owner: "数据管理员", status: "待审核" },
  { title: "定时调度", owner: "调度中心", status: "运行中" },
  { title: "外接数据", owner: "数据工程", status: "已完成" },
  { title: "备份策略", owner: "系统运维", status: "待配置" },
  { title: "权限审计", owner: "安全中心", status: "进行中" },
  { title: "性能优化", owner: "平台研发", status: "进行中" },
  { title: "告警处理", owner: "运维值班", status: "处理中" },
  { title: "报表巡检", owner: "业务分析", status: "待执行" },
  { title: "发布回滚", owner: "发布管理", status: "已就绪" },
];

const reports = [
  {
    title: "销售经营日报",
    owner: "华东大区",
    updated: "今天 09:20 更新",
    status: "已发布",
  },
  {
    title: "门店周度损益分析",
    owner: "经营分析组",
    updated: "今天 08:45 更新",
    status: "待发布",
  },
  {
    title: "库存周转监控看板",
    owner: "供应链中心",
    updated: "昨天 21:30 更新",
    status: "草稿",
  },
  {
    title: "客户增长洞察",
    owner: "市场运营",
    updated: "昨天 18:10 更新",
    status: "已发布",
  },
];

const activities = [
  {
    title: "批量刷新任务完成",
    desc: "共刷新 32 份报表，耗时 14 分钟。",
  },
  {
    title: "权限审批通过",
    desc: "新增 3 个角色，已同步到目录管理。",
  },
  {
    title: "告警策略触发",
    desc: "发现 2 个超时任务，已自动重试。",
  },
  {
    title: "发布任务排队",
    desc: "4 个报表等待发布审批。",
  },
];

const quickGrid = document.getElementById("quick-grid");
const taskGrid = document.getElementById("task-grid");
const searchInput = document.getElementById("search");
const quickCount = document.getElementById("quick-count");
const taskCount = document.getElementById("task-count");
const reportList = document.getElementById("report-list");
const reportCount = document.getElementById("report-count");
const activityList = document.getElementById("activity-list");

const renderQuick = (items) => {
  quickGrid.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="tag">${item.tag}</span>
      <h4>${item.title}</h4>
      <p>${item.desc}</p>
      <span class="arrow">➔</span>
    `;
    quickGrid.appendChild(card);
  });
  quickCount.textContent = `共 ${items.length} 个入口`;
};

const renderTasks = (items) => {
  taskGrid.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "task-card";
    card.innerHTML = `
      <div class="task-info">
        <h4>${item.title}</h4>
        <span>${item.owner}</span>
      </div>
      <span class="task-status">${item.status}</span>
    `;
    taskGrid.appendChild(card);
  });
  taskCount.textContent = `共 ${items.length} 项任务`;
};

const statusClassMap = {
  已发布: "success",
  待发布: "warning",
  草稿: "draft",
};

const renderReports = (items) => {
  reportList.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("div");
    const badgeClass = statusClassMap[item.status] || "draft";
    card.className = "report-item";
    card.innerHTML = `
      <div class="report-title">
        <h4>${item.title}</h4>
        <span>${item.updated}</span>
      </div>
      <span class="badge ${badgeClass}">${item.status}</span>
      <span class="report-owner">${item.owner}</span>
    `;
    reportList.appendChild(card);
  });
  reportCount.textContent = `共 ${items.length} 份报表`;
};

const renderActivities = (items) => {
  activityList.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("li");
    card.className = "activity-item";
    card.innerHTML = `
      <h5>${item.title}</h5>
      <p>${item.desc}</p>
    `;
    activityList.appendChild(card);
  });
};

const filterContent = () => {
  const keyword = searchInput.value.trim();
  const quickFiltered = quickEntries.filter(
    (item) =>
      item.title.includes(keyword) ||
      item.tag.includes(keyword) ||
      item.desc.includes(keyword)
  );
  const taskFiltered = tasks.filter(
    (item) => item.title.includes(keyword) || item.owner.includes(keyword)
  );
  const reportFiltered = reports.filter(
    (item) =>
      item.title.includes(keyword) ||
      item.owner.includes(keyword) ||
      item.status.includes(keyword)
  );
  renderQuick(quickFiltered);
  renderTasks(taskFiltered);
  renderReports(reportFiltered);
};

searchInput.addEventListener("input", filterContent);

renderQuick(quickEntries);
renderTasks(tasks);
renderReports(reports);
renderActivities(activities);
