# OpenSourceKM.github.io

OSKM 组织官网：介绍开源知识地图项目、引导开发者参与、提供 AI Agent 访问入口。零构建依赖的静态站点，可直接由 GitHub Pages 托管。

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 发布到 GitHub Pages

在 GitHub 上创建 `OpenSourceKM/OpenSourceKM.github.io` 公开仓库后，把本目录推送到 `main` 分支，并在 Settings → Pages → Build and deployment 中选择 `Deploy from a branch` / `main` / `/ (root)`。站点地址即 `https://OpenSourceKM.github.io`。

## 文件说明

- `index.html`：单页站点（项目矩阵、知识地图、AI 时代定位、参与指南、Agent 访问指南）
- `assets/style.css`、`assets/app.js`：样式与轻量交互
- `llms.txt`：组织级 Agent 索引
