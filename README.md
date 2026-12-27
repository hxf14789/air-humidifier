# Air Humidifier Card

基于 [mini-humidifier](https://github.com/artem-sedykh/mini-humidifier) v3.5.2 定制的 Home Assistant Lovelace 加湿器卡片，可通过 HACS 自定义存储库安装。

在保留原版控件布局与全部设备预设、模板能力的基础上，参照 Bubble Card 空调卡片做了外观优化：

- **弧形边框**：大圆角 `28px`，自动跟随主题的 `--bubble-card-border-radius`
- **整体背景色**：浅灰 `#e5e5e5`（与 Bubble Card 空调卡片一致），自动跟随 `--bubble-card-background-color`
- **自动深浅色**：随 Home Assistant 主题（`hass.themes.darkMode`）或系统 `prefers-color-scheme` 切换深浅色，深色下自动调整背景、圆形底座、文字与图标颜色
- **白色圆形底座**：加湿器主图标与电源按钮带白色圆底和淡阴影（深色下自动切为深灰底座）
- **图标居中**：主图标与模式图标（`mdi:fan`）按 flex 精确居中，不随 HA 版本行高漂移
- **紧凑布局**：当前湿度与单位上移至名称行；设定值去除前置图标、跟随滑块拇指并位于轨道正上方；模式图标、`sleep` 与滑动条水平中心对齐，两行间距收紧

## 安装（HACS）

1. 打开 **HACS → 前端（Lovelace）**，点击右上角「⋮」→ **自定义存储库**
2. 填写仓库地址：`hxf14789/air-humidifier`，类别选择 **前端（Lovelace）**，添加
3. 在列表中找到 **Air Humidifier** 并点击下载安装
4. 进入 **设置 → 仪表盘 → 资源**，点击「添加资源」：
   - URL：`/hacsfiles/air-humidifier/mini-humidifier-bundle.js`
   - 资源类型：**JavaScript 模块**
5. 硬刷新浏览器缓存（Ctrl+F5 / Cmd+Shift+R）

> 本插件与上游 `mini-humidifier` 使用相同的卡片类型 `custom:mini-humidifier`，用于替换原版。请勿同时加载两个版本的资源，否则浏览器会保留先加载的那一份。

## 用法

```yaml
type: custom:mini-humidifier
entity: humidifier.bedroom
model: humidifier
```

更多设备预设、指示器和按钮的自定义写法见 [上游文档](https://artem-sedykh.github.io/mini-humidifier/)。

## 主题变量

| 变量 | 默认值 | 说明 |
|---|---|---|
| `mini-humidifier-background-color` | `var(--bubble-card-background-color, #e5e5e5)`，深色 `#2c2c2e` | 卡片整体背景色 |
| `mini-humidifier-border-radius` | `var(--bubble-card-border-radius, 28px)` | 卡片弧形圆角 |
| `mini-humidifier-border-color` | `transparent` | 卡片边框颜色 |
| `mini-humidifier-border-width` | `0px` | 卡片边框宽度 |
| `mini-humidifier-box-shadow` | `none` | 卡片阴影 |
| `mini-humidifier-control-background` | `white`，深色 `#3a3a3d` | 图标与电源按钮底座背景 |
| `mini-humidifier-control-shadow` | `0 2px 8px rgba(0, 0, 0, .04)`，深色 `.35` | 底座阴影 |

卡片默认自动跟随深浅色主题，无需额外配置。若要手动覆盖，可在 HA 主题中指定：

```yaml
mini-humidifier-background-color: "#2c2c2e"
mini-humidifier-control-background: "#3a3a3d"
```

## 兼容性

| 项目 | 要求 |
|---|---|
| Home Assistant | 2022.11 或更新 |
| 实体域 | `fan` 或 `humidifier` |

## 致谢与许可

上游项目 [artem-sedykh/mini-humidifier](https://github.com/artem-sedykh/mini-humidifier) © 2020 Artem Sedykh，采用 MIT 许可证。本仓库保留原版权声明，样式定制部分同样遵循 MIT。详见 [LICENSE](./LICENSE)。
