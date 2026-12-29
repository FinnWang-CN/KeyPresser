简体中文 | [English](readme.md)

# KeyPresser

Windows 自动化工具套件，集键盘定时按键、无注入找图触发、鼠标连点、窗口相对录制回放与Arduino 硬件模拟按键于一体。

[![Platform](https://img.shields.io/badge/平台-Windows%2010%2F11%20(x64)-0078D4?logo=windows&logoColor=white)](https://keypresser.onepeak.cn/)
[![License](https://img.shields.io/badge/开源协议-MIT-green)](LICENSE)
[![Latest Release](https://img.shields.io/badge/专业版-v6.7.7-2ea44f)](https://github.com/FinnWang-CN/KeyPresser/releases)
[![itch.io](https://img.shields.io/badge/itch.io-%2414.99%20买断便携版-FA5C5C?logo=itch.io&logoColor=white)](https://finnwang.itch.io/keypresser)
[![Microsoft Store](https://img.shields.io/badge/Microsoft%20Store-7天免费试用-0078D4?logo=windows&logoColor=white)](https://apps.microsoft.com/detail/9N5JXLCS8M0L)
[![KeyPresserNext](https://img.shields.io/badge/KeyPresserNext-MCP%20%2F%20DSH%20%2419.99-10B981)](https://finnwang.itch.io/keypressernext)
[![YouTube](https://img.shields.io/badge/YouTube-观看演示视频-FF0000?logo=youtube&logoColor=white)](https://youtu.be/mELIWQ57JWo)
[![Website](https://img.shields.io/badge/官网-keypresser.onepeak.cn-1d7bf2)](https://keypresser.onepeak.cn/)

<p align="center">
  <img src="website/carousel/home-6.7.0.png" alt="KeyPresser 中文主界面" width="330" />
  &nbsp;&nbsp;
  <img src="website/carousel/mod-keypresser-zh.webp" alt="KeyPresser 键盘模块界面" width="330" />
</p>

## 演示视频

<p align="center">
  <a href="https://youtu.be/mELIWQ57JWo">
    <img src="website/carousel/keypresser-youtube-thumb.png" alt="观看 KeyPresser v1.0 6合1 Windows 自动化套件演示视频" width="680" />
  </a>
</p>

## 版本对比一览

| 版本 | 价格 | 形态与账号 | 包含模块 | 获取方式 |
| --- | --- | --- | --- | --- |
| **开源版（MIT）** | 免费 | 下载源码自行编译（`KeyPresser.pro` / Qt） | 基础后台窗口定时按键 | 本仓库源码 |
| **离线买断便携版（itch.io）** | **$14.99 USD** 一次买断 | 100% 本地离线便携 ZIP，免账号免联网 | **6 大核心模块**（键盘定时、识图按键、鼠标助手、鼠标识图、窗口录制回放、Arduino 硬件版） | [前往 itch.io 获取](https://finnwang.itch.io/keypresser) |
| **Microsoft Store 商店版** | 一次买断（**7 天免费试用**） | 微软商店 MSIX 安装包，安全更新 | **6 大核心模块**（无注入 WGC/DXGI/GDI 截图与标准输入） | [Microsoft Store](https://apps.microsoft.com/detail/9N5JXLCS8M0L) |
| **KeyPresserNext（AI / MCP）** | **$19.99 USD** 一次买断 | 100% 本地便携 ZIP + MCP 与 DSH 0.2.1+/0.2.2 插件 | 统一动作行编辑器（键鼠 + 识图）+ AI Agent 控制 | [前往 itch.io 获取](https://finnwang.itch.io/keypressernext) |
| **专业版（v6.7.7）** | 免费试用 3 天 | 安装包，支持在线更新与账号授权 | **完整 8 大模块**（6 大核心 + `KeyMouseGo` + `Python 脚本系统`） | [官网下载](https://keypresser.onepeak.cn/) · [GitCode 国内镜像](https://gitcode.com/FinnWang/KeyPresser/releases) · [GitHub Releases](https://github.com/FinnWang-CN/KeyPresser/releases) |

## 核心模块与亮点

### 6 大核心模块（买断便携版 & 专业版均包含）

- **KeyPresser（键盘定时）**：支持后台 / Windows / DirectX 模式、独立并行或顺序触发、按下时长（长按）、随机间隔、批量 `.txt`/`.csv` 导入以及侧边定时任务弹窗。
- **KeyPresser 识图版**：基于无注入 WGC / DXGI / GDI 截图匹配模板图标并触发按键，支持相似度、偏色容差、随机偏移及一键测试截图/测试匹配。
- **鼠标助手**：轻量定点连点器，支持左/右/中键、异步双击、滚轮动作与十字准星拾取坐标。
- **鼠标助手识图版**：在内存中定位目标图标并点击中心位置，支持随机像素偏移。
- **窗口录制回放**：相对目标窗口录制与倍速循环回放键鼠轨迹。
- **KeyPresser 硬件版（Arduino Leonardo）**：通过 Arduino Leonardo（USB-HID）硬件模拟键盘输入；当标准版、识图版在特定软件或游戏中不生效时可使用此版本。

### 专业版专属扩展模块

- **KeyMouseGo**：键鼠动作录制与回放工具。
- **Python 脚本系统**：支持编写并运行自定义 Python 自动化脚本。

### 安全与体验

- 支持深色 / 浅色主题与中英双语界面（简体中文 / English）。
- 内置多重紧急停止保护，操作可控可预期。
- 面向桌面办公 / QA 自动化、防手腕劳损（无障碍辅助）以及单机 / 放置类游戏场景；后台输入兼容性取决于目标程序与所选输入模式。

## 开源版源码编译

本仓库根目录保留了基于 [MIT 协议](LICENSE) 开源的基础版源码（`KeyPresser.pro`、`keypresser.cpp`、`main.cpp` 等），可在 Windows 上使用 **Qt**（`qmake` 或 Qt Creator）自行编译。

启动后选择目标窗口，勾选需要发送的键盘消息，选择按键并设置间隔时间，点击 **开始** / **停止** 即可控制。

> [MIT 许可协议](LICENSE) 仅适用于本仓库内的开源版源码，不适用于独立的离线买断便携版与专业版安装包。

## 教程与资源

- [KeyPresser 官网](https://keypresser.onepeak.cn/) · [GitCode 国内下载镜像](https://gitcode.com/FinnWang/KeyPresser/releases)
- [itch.io 离线买断便携版（$14.99）](https://finnwang.itch.io/keypresser)
- [Microsoft Store 商店版（7 天免费试用）](https://apps.microsoft.com/detail/9N5JXLCS8M0L)
- [KeyPresserNext — AI / MCP 统一动作行自动化（itch.io $19.99）](https://finnwang.itch.io/keypressernext)
- [GitHub Releases 与校验值](https://github.com/FinnWang-CN/KeyPresser/releases)
- [Notepad++ 宏录制教程（英文）](https://keypresser.onepeak.cn/notepad-plus-plus-macro-tutorial.html)
- [隐私政策](https://keypresser.onepeak.cn/privacy.html)

## 技术支持与定制开发

- **邮箱**：`finnsoft@qq.com`
- **微信**：`FinnSoft`

## 官网维护

官网静态文件位于 [`website/`](website/README.md)，由本仓库 GitHub Pages 自动部署，访问地址保持 https://keypresser.onepeak.cn/ 。
