// 独立新项目 Firebase 配置与初始化数据（与旧项目完全隔离）
// 部署新项目前，请前往 Firebase Console 新建独立项目，并替换下方全部字段：
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAQbhIqlyxrax4cRvzq0mPhNrualFriQZQ",
  authDomain: "fleet-dispatch-v4.firebaseapp.com",
  databaseURL: "https://fleet-dispatch-v4-default-rtdb.firebaseio.com",
  projectId: "fleet-dispatch-v4",
  storageBucket: "fleet-dispatch-v4.firebasestorage.app",
  messagingSenderId: "197908533079",
  appId: "1:197908533079:web:4213bd4ef1f52512a43812"
};

const PRESET_DESTINATIONS_50 = [];

window.FIREBASE_CONFIG = FIREBASE_CONFIG;
window.PRESET_DESTINATIONS_50 = PRESET_DESTINATIONS_50;

window.FleetDispatchConfig = {
  FIREBASE_CONFIG,
  PRESET_DESTINATIONS_50,
  DB_ROOT_PATH: "fleetDispatchV4",
  STORAGE_PREFIX: "fleet_v4_",
  DRIVER_AUTH_DOMAIN: "driver.local",
  DEFAULT_STATE: {
    vehicles: ["1号车", "2号车", "3号车", "4号车"],
    vehicleInfos: {},
    admins: [
      { id: "adm-1", name: "系统管理员", email: "lwhai1@gmail.com", active: true, passwordSet: false }
    ],
    drivers: [],
    members: [],
    savedDestinations: [],
    regularRoutes: [],
    orders: [],
    autoPushLog: {},
    notificationSeq: 0,
    updatedAt: new Date().toISOString()
  }
};
