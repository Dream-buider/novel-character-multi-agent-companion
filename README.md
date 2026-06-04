# 小说角色多智能体陪伴系统

一个面向《智能体实战开发》课程展示的纯前端项目。系统围绕“小说角色陪伴”场景，将一次角色回复拆成四个智能体协作步骤，并在页面中同步展示各模块结果、当前动作和当前场景。

## 项目特点

- 纯 `HTML + CSS + JavaScript` 实现，无数据库、无登录注册、无后端依赖。
- 直接双击 [index.html](C:\Users\Star\Desktop\总项目文件\外包\novel-character-multi-agent-companion\index.html) 即可演示。
- 采用 `Agent1 -> Agent2 -> Agent3 -> Agent4` 的课程化多智能体结构。
- 通过前端动画模拟“低头沉思、微笑注视、侧身轻叹、凝神思索”等动作反馈。
- 支持角色图片上传，适合录制演示视频时替换为任意小说人物立绘。

## 多智能体说明

1. `Agent1 角色对话师`
   根据角色名称、作品名称和角色设定生成符合人物性格的回答。
2. `Agent2 动作分析师`
   根据角色回复和用户问题识别动作状态，并驱动页面中的人物动画。
3. `Agent3 场景生成师`
   根据作品背景和当前情绪生成陪伴场景。
4. `Agent4 总导演`
   汇总前三个智能体结果，输出最终陪伴回复，体现协调者与 Reduce 机制。

## 使用方法

1. 打开项目根目录中的 [index.html](C:\Users\Star\Desktop\总项目文件\外包\novel-character-multi-agent-companion\index.html)。
2. 左侧填写或选择角色信息。
3. 可选上传角色图片。
4. 在右侧输入问题，点击“启动多智能体”。
5. 观察四个智能体模块结果，以及当前动作、当前场景和最终陪伴回复。

## 推荐演示示例

- 角色：林黛玉
- 作品：红楼梦
- 角色设定：敏感、多愁善感、聪慧
- 问题：你今天为什么不开心？

## 文件说明

- [index.html](C:\Users\Star\Desktop\总项目文件\外包\novel-character-multi-agent-companion\index.html)：页面结构
- [style.css](C:\Users\Star\Desktop\总项目文件\外包\novel-character-multi-agent-companion\style.css)：深色科技风界面和动作动画
- [app.js](C:\Users\Star\Desktop\总项目文件\外包\novel-character-multi-agent-companion\app.js)：四智能体模拟逻辑
- [DESIGN.md](C:\Users\Star\Desktop\总项目文件\外包\novel-character-multi-agent-companion\DESIGN.md)：课程设计文档
- [项目结构说明.md](C:\Users\Star\Desktop\总项目文件\外包\novel-character-multi-agent-companion\项目结构说明.md)：目录说明
- [演示步骤说明.md](C:\Users\Star\Desktop\总项目文件\外包\novel-character-multi-agent-companion\演示步骤说明.md)：演示与录屏流程

## 适用定位

这个项目不是商业化产品，而是一个课程项目级 Demo。核心价值在于：

- 清楚演示多智能体协同思想
- 明确体现任务拆分和协调者机制
- 适合快速完成源码、设计文档和演示视频
