# ReadFlow · 英文精读（手机适配版）

这是一个可部署为 HTTPS 网站、可安装到安卓主屏幕的 EPUB 精读 PWA 原型。

## 书架（5 本）
1. The Story of Doctor Dolittle（A2）
2. The Tale of Peter Rabbit（B1）
3. The Velveteen Rabbit（B1）
4. The Wonderful Wizard of Oz（B1）
5. Black Beauty（B1）

## 手机使用方式
本压缩包是网站源码，不是直接安装的 APK。要让安卓手机随时打开，需要先把整个文件夹部署到一个 HTTPS 网址。

### 最简单：GitHub Pages
1. 解压本压缩包。
2. 在 GitHub 新建一个空仓库，例如 `readflow`。
3. 将解压后的文件和 `books` 文件夹中的内容上传到仓库根目录（确保 `index.html` 位于根目录）。
4. 进入仓库 Settings → Pages。
5. 在 Build and deployment 中选择 Deploy from a branch，Branch 选 `main`，文件夹选 `/ (root)`，保存。
6. 等待 GitHub Pages 给出网址。用安卓 Chrome 打开该网址。
7. 在 Chrome 菜单选择“安装应用”或“添加到主屏幕”。

### 电脑本地预览
在解压后的文件夹中运行：
```bash
python -m http.server 8000
```
然后在电脑浏览器打开 `http://localhost:8000`。

## 手机阅读操作
- 轻点一个英文单词：尝试选中并打开词句学习卡。
- 长按并拖动英文：选中一段短语后保存。
- 阅读器章节栏可切换章节，顶部书架可横向滑动切换书籍。
- 如果手机长按选词不顺手，可先用浏览器原生文本选择，再查看词句学习卡。

## 当前功能
- 五本 EPUB 内置书架，支持另行导入 EPUB
- 手机响应式布局、PWA 安装入口、基础离线缓存
- 点击单词/选中短语，保存中文释义、词性、音标、原句、书名/章节、个人笔记
- 精读笔记、CSV、Anki TSV、JSON 导入/导出
- 阅读进度和词库保存在当前浏览器设备

## 重要限制
- 目前是静态网页，没有账号和云数据库。手机和电脑分别保存自己的阅读进度和词库，**不会自动同步**。
- 词条中文释义由学习者填写；尚未接入 AI 中文释义或 AI 自动句子分析。
- 首次打开需要联网加载 EPUB.js（CDN）。书籍文件会在首次成功加载后尝试缓存；首次加载过后可在同一设备上离线打开已缓存内容。
- 请定期导出 JSON 备份，避免清理浏览器数据造成学习记录丢失。
