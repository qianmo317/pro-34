# 皇家金殿酒店管理系统 (Royal Palace Hotel Management System)

> 金色奢华主题 · 高端酒店风格 · React 18 + Vite + TypeScript + MUI 5

---

## 项目简介

皇家金殿酒店管理系统是一款面向高端豪华酒店的全功能前台管理系统，涵盖登录认证、客房状态看板、预订管理、入住退房全流程等核心业务模块。系统采用金色奢华深色主题设计，搭配优雅的衬线字体和精致的渐变效果，彰显五星级酒店的尊贵品质。

---

## 技术栈

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | React | ^18.3.1 |
| 构建工具 | Vite | ^6.3.5 |
| 语言 | TypeScript | ~5.8.3 |
| UI 组件库 | Material-UI (MUI) | ^5.15.20 |
| 路由 | React Router DOM | ^6.24.0 |
| 状态管理 | Zustand | ^4.5.4 |
| 日期处理 | date-fns | ^3.6.0 |
| 样式方案 | Emotion CSS-in-JS | ^11.11.4 |

---

## 核心功能

### 1. 登录系统
- 多角色支持：管理员 / 前台接待 / 经理
- 登录状态持久化（localStorage）
- 路由守卫保护

### 2. 仪表盘 (Dashboard)
- 实时入住率统计
- 在住客人数量
- 今日预订数量
- 今日营收概览
- 各楼层房态分布
- 今日入住列表
- 最新预订列表

### 3. 客房状态楼层看板
- 5 层楼 × 12 间客房 = 60 间房
- 楼层 Tab 切换
- 6 列响应式房间卡片网格
- 5 种房态实时显示（空闲/占用/预订/维修/清扫）
- 房间详情对话框
- 快捷入住/退房操作

### 4. 预订管理
- 预订列表（支持搜索和状态筛选）
- 新建预订（分步表单 + 实时费用计算）
- 预订详情查看
- 预订确认 / 取消操作

### 5. 入住退房流程
- **入住登记**：客人信息录入、押金收取、关联预订
- **退房结算**：房费自动计算、消费项目添加、多支付方式、账单明细
- 状态自动联动更新（房间状态、预订状态）

---

## 设计风格

### 金色奢华主题配色
- 主金色：`#D4AF37` (Royal Gold)
- 深金色：`#B8860B` (Dark Goldenrod)
- 亮金色：`#FFD700` (Gold)
- 香槟金：`#F7E7CE` (Champagne)
- 象牙白：`#FFFFF0` (Ivory)
- 深暖黑：`#0a0a0a` / `#121212` / `#1a1a1a`

### 字体方案
- **Cinzel**：标题字体（古典衬线，皇室风格）
- **Cormorant Garamond**：副标题字体（优雅衬线）
- **Inter**：正文字体（现代无衬线，高可读性）

---

## 项目结构

```
royal-palace-hotel/
├── src/
│   ├── components/
│   │   └── layout/          # 布局组件
│   │       ├── AppLayout.tsx    # 主布局框架
│   │       ├── Navbar.tsx       # 顶部导航栏
│   │       └── Sidebar.tsx      # 侧边菜单栏
│   ├── pages/                # 页面组件
│   │   ├── Login.tsx            # 登录页
│   │   ├── Dashboard.tsx        # 仪表盘
│   │   ├── RoomsBoard.tsx       # 客房看板
│   │   ├── Bookings.tsx         # 预订列表
│   │   ├── BookingNew.tsx       # 新建预订
│   │   ├── BookingDetail.tsx    # 预订详情
│   │   ├── CheckIn.tsx          # 入住登记
│   │   └── CheckOut.tsx         # 退房结算
│   ├── store/                # Zustand 状态管理
│   │   ├── authStore.ts         # 认证状态
│   │   ├── roomsStore.ts        # 客房状态
│   │   ├── bookingsStore.ts     # 预订状态
│   │   └── stayStore.ts         # 入住记录状态
│   ├── theme/                # MUI 主题配置
│   │   ├── colors.ts            # 金色调色板
│   │   ├── typography.ts        # 字体方案
│   │   ├── components.ts        # 组件样式覆盖
│   │   └── index.ts             # 主题导出
│   ├── types/                # TypeScript 类型定义
│   │   └── index.ts
│   ├── utils/                # 工具函数
│   │   ├── constants.ts         # 常量配置
│   │   ├── formatters.ts        # 格式化工具
│   │   └── mock/
│   │       └── data.ts          # Mock 数据生成
│   ├── router/               # 路由配置
│   │   └── index.tsx
│   ├── App.tsx               # 根组件
│   ├── main.tsx              # 入口文件
│   └── index.css             # 全局样式
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 快速开始

### 环境要求
- Node.js >= 18.0.0
- pnpm 或 npm 或 yarn

### 安装依赖

```bash
# 使用 pnpm（推荐）
pnpm install

# 或使用 npm
npm install

# 或使用 yarn
yarn install
```

### 启动开发服务器

```bash
pnpm dev
```

启动后访问 http://localhost:5173

### 构建生产版本

```bash
pnpm build
```

构建产物输出到 `dist/` 目录

### 预览生产构建

```bash
pnpm preview
```

### 类型检查

```bash
pnpm check
```

### 代码检查

```bash
pnpm lint
```

---

## 演示账号

| 用户名 | 密码 | 角色 |
|--------|------|------|
| admin | admin123 | 系统管理员 |
| reception | recept123 | 前台接待 |
| manager | manager123 | 经理 |

> 登录页面已预填 admin/admin123，可直接点击登录体验。

---

## 房型与房价

| 房型 | 价格（元/晚） | 楼层位置 | 数量 |
|------|---------------|----------|------|
| 标准间 Standard | ¥888 | 1-2 层中部 | 36 间 |
| 豪华间 Deluxe | ¥1,688 | 3-4 层中部 | 16 间 |
| 商务套房 Suite | ¥3,688 | 各层次两侧 | 6 间 |
| 总统套房 Presidential | ¥9,999 | 各层两端 | 2 间 |

---

## 房态说明

| 状态 | 颜色 | 说明 |
|------|------|------|
| 空闲 Vacant | 翡翠绿 | 房间干净可入住 |
| 占用 Occupied | 酒红 | 客人正在入住 |
| 预订 Reserved | 天蓝 | 已被预订待入住 |
| 维修 Maintenance | 琥珀黄 | 设备维修中 |
| 清扫 Cleaning | 香槟金 | 退房后正在清洁 |

---

## 核心流程

### 预订 → 入住 → 退房

1. **创建预订**：填写客人信息 → 选择房型和日期 → 系统自动计算房费 → 保存预订
2. **预订确认**：在预订列表中点击「确认」锁定预订
3. **办理入住**：在客房看板点击空闲房 → 填写客人信息（关联预订时自动填充）→ 收取押金 → 确认入住，房间状态变为「占用」
4. **添加消费**：退房前可在退房页面添加餐饮、迷你吧等额外消费
5. **办理退房**：系统自动计算房费 + 消费 - 押金 → 选择支付方式 → 确认退房，房间状态变为「清扫」

---

## 状态管理

系统使用 Zustand 进行状态管理，共 4 个独立 Store：

- **authStore**：用户登录状态（持久化到 localStorage）
- **roomsStore**：60 间客房的实时状态和统计
- **bookingsStore**：预订的 CRUD 和状态流转
- **stayStore**：入住记录、退房结算、额外消费

所有业务操作会自动联动更新相关 Store（如入住时自动更新房间状态和预订状态）。

---

## 数据说明

本项目为纯前端演示版本，所有数据：
- 初始 Mock 数据由 `src/utils/mock/data.ts` 自动生成
- 运行时状态通过 Zustand 管理
- 登录状态通过 `zustand/middleware` 的 `persist` 持久化到 localStorage
- 刷新页面后，除登录状态外，业务数据会重置为初始 Mock 状态

---

## License

MIT © Royal Palace Hotel
