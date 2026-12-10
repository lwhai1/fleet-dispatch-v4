# 车队调度系统（独立新项目部署版 · V4）

本目录为**完全独立的新版本**，与原有项目及旧 Firebase 数据库路径分离：
- 默认 Realtime Database 根节点：`fleetDispatchV4`
- 默认本地存储前缀：`fleet_v4_`
- 包含页面：
  - `dispatcher.html`：调度员主工作台（专注实时状态、会员卡片池、常规线路执行与临时多站点派单、未完成订单）
  - `orders.html`：独立“全部订单记录”查询、时间调整与 CSV 导出页面
  - `driver.html`：司机端任务清单（手机号 + 密码登录 / 首次设密）
  - `firebase-config.js`：独立 Firebase 项目配置与默认初始化数据

## 部署步骤

1. **创建独立 Firebase 项目**
   - 前往 Firebase Console 新建一个独立项目（不要复用旧项目）。
   - 开启 **Authentication -> Email/Password** 登录方式。
   - 创建 **Realtime Database**，并根据业务需要配置安全规则。
   - 在“项目设置 -> 您的应用（Web 应用）”中获取配置，填入 `firebase-config.js`。

2. **创建独立 GitHub 仓库并部署**
   - 在 GitHub 新建一个独立仓库（例如 `fleet-dispatch-system-v4`）。
   - 将本压缩包解压后的 `dispatcher.html`、`orders.html`、`driver.html`、`firebase-config.js`、`README.md` 上传至仓库根目录。
   - 如需使用 GitHub Pages，在仓库 `Settings -> Pages` 中启用部署即可。
