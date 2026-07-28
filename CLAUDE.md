# 高考倒计时 (Gaokao Countdown)

## 项目简介

一个桌面应用程序，根据用户选择的高考地区和年份，自动计算并显示距离高考第一天的剩余天数。支持 Windows 和 macOS 平台。

## 产品目标

为考生、家长及教师提供一个简洁直观的高考倒计时工具，帮助用户清晰了解距离高考的时间。

## 核心功能

1. **地区选择** — 从下拉列表中选择 31 个省份/地区
2. **年份选择** — 选择目标高考年份（支持过去与未来年份）
3. **倒计时显示** — 精确显示距离高考第一天的剩余天数
4. **考试日期展示** — 展示该地区对应的高考具体起止日期
5. **自动适配** — 根据所选地区自动匹配高考模式（2天/3天/4天）

## 技术栈

| 层面 | 技术 |
|------|------|
| 桌面外壳 | Tauri v2 (Rust) |
| 前端界面 | HTML + CSS + 原生 JavaScript |
| 样式方案 | 纯 CSS（无框架依赖） |
| 包管理器 | npm |
| 打包输出 | .exe (Windows) / .dmg + .app (macOS) |
| 包体积 | 约 5MB |

## 高考数据模型

全国 31 个省级行政区的高考分为三种模式：

### 新高考「3+3」模式 — 4 天（6月7日-10日）
北京、天津、上海、浙江、山东、海南（共 6 个）

- 上海实际统考为 6月7日-9日（3天）
- 浙江省包含选考科目「技术」

### 新高考「3+1+2」模式 — 3 天（6月7日-9日）
河北、山西、内蒙古、辽宁、吉林、黑龙江、江苏、安徽、福建、江西、河南、湖北、湖南、广东、广西、重庆、四川、贵州、云南、陕西、甘肃、青海、宁夏（共 23 个）

- 内蒙古、辽宁、四川、青海有民族语言加试，实际延至 6月10日

### 传统文理分科模式 — 2 天（6月7日-8日）
西藏、新疆（共 2 个）

- 西藏少数民族考生有藏语文加试（6月9日）

> 全国统考科目（语文、数学、外语）在 6月7日-8日 举行，各省一致。差异仅在选考科目/民族语文的天数。

## 项目结构

```
gaokao-countdown/
├── CLAUDE.md              # 本文件 — 项目文档
├── package.json           # Node.js 项目配置
├── frontend/              # 前端代码（独立目录，供 Tauri 打包）
│   ├── index.html         # 主页面
│   └── src/
│       ├── style.css      # 样式文件
│       └── main.js        # 核心逻辑（省份数据 + 倒计时计算）
└── src-tauri/             # Tauri 桌面端（Rust）
    ├── Cargo.toml          # Rust 项目配置
    ├── tauri.conf.json     # Tauri 应用配置
    ├── build.rs            # Tauri 构建脚本
    ├── capabilities/
    │   └── default.json    # 权限配置
    ├── icons/              # 应用图标（自动生成）
    └── src/
        ├── lib.rs          # Rust 库入口
        └── main.rs         # Rust 主入口
```

## 构建产物

| 文件 | 路径 | 大小 |
|------|------|------|
| macOS 应用包 | `src-tauri/target/release/bundle/macos/高考倒计时.app` | ~9MB |
| macOS DMG 安装包 | `src-tauri/target/release/bundle/dmg/高考倒计时_1.0.0_aarch64.dmg` | ~2.8MB |
| Windows 安装包 | `src-tauri/target/release/bundle/msi/高考倒计时_1.0.0_x64.msi` | ~3MB（预估） |

## 开发协作规则 ⚠️ 重要

本项目的用户为非技术背景。在整个开发过程中，**任何技术方面的决策**（包括但不限于技术选型、库的选择、架构设计、代码风格、工具配置等），Claude 必须：

1. **列出 2-4 个可行方案**
2. **用通俗语言解释每个方案的优缺点**
3. **标注推荐方案并说明理由**
4. **等待用户选择后**再继续执行

Claude 不得自行做出技术决策，不得假设用户的技术偏好。

此规则适用于整个项目的所有阶段。

---

## 构建与运行

### macOS

**前置条件（一次性安装）：**
1. 安装 Rust：终端运行 `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`
2. 安装 Node.js：从 https://nodejs.org 下载安装包

**构建步骤：**
```bash
cd gaokao-countdown
npm install              # 安装 Tauri CLI 依赖
npm run tauri build      # 生产构建
```

构建产物：
- `.app` 应用包：`src-tauri/target/release/bundle/macos/高考倒计时.app`
- `.dmg` 安装包：`src-tauri/target/release/bundle/dmg/高考倒计时_1.0.0_aarch64.dmg`

### Windows

**前置条件（一次性安装）：**
1. 安装 Rust：从 https://rustup.rs 下载 `rustup-init.exe` 并运行
2. 安装 Node.js：从 https://nodejs.org 下载安装包
3. 安装 Microsoft Visual Studio C++ Build Tools（或完整的 Visual Studio）

**构建步骤（PowerShell / 命令提示符）：**
```bash
cd gaokao-countdown
npm install              # 安装 Tauri CLI 依赖
npm run tauri build      # 生产构建
```

构建产物：
- `.msi` 安装包：`src-tauri/target/release/bundle/msi/高考倒计时_1.0.0_x64.msi`
- `.exe` 安装包：`src-tauri/target/release/bundle/nsis/高考倒计时_1.0.0_x64-setup.exe`
