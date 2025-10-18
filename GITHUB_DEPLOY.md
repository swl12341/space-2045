# GitHub部署指南

## 🚀 将游戏上传到GitHub并启用GitHub Pages

### 第一步：创建GitHub仓库

1. **登录GitHub**
   - 访问 [github.com](https://github.com)
   - 登录您的账户

2. **创建新仓库**
   - 点击右上角的 "+" 号
   - 选择 "New repository"
   - 仓库名称建议：`space-mission-2045` 或 `earth-end-astronaut`
   - 描述：`2045年地球末日 - 女航天员的最后任务体验游戏`
   - 选择 "Public"（公开，这样才能使用GitHub Pages）
   - **不要**勾选 "Initialize this repository with a README"
   - 点击 "Create repository"

### 第二步：上传文件到GitHub

#### 方法一：使用Git命令行（推荐）

1. **初始化本地Git仓库**
   ```bash
   cd d:\cursorTest\test2
   git init
   ```

2. **添加所有文件**
   ```bash
   git add .
   git commit -m "Initial commit: 2045地球末日航天员体验游戏"
   ```

3. **连接到GitHub仓库**
   ```bash
   git remote add origin https://github.com/您的用户名/仓库名.git
   ```

4. **推送到GitHub**
   ```bash
   git branch -M main
   git push -u origin main
   ```

#### 方法二：使用GitHub网页上传

1. **进入仓库页面**
   - 在GitHub上打开您刚创建的仓库

2. **上传文件**
   - 点击 "uploading an existing file"
   - 拖拽以下文件到页面：
     - `index.html`
     - `styles.css`
     - `script.js`
     - `README.md`

3. **提交更改**
   - 在底部填写提交信息："Initial commit"
   - 点击 "Commit changes"

### 第三步：启用GitHub Pages

1. **进入仓库设置**
   - 在仓库页面点击 "Settings" 标签

2. **找到Pages设置**
   - 在左侧菜单中找到 "Pages"

3. **配置Pages**
   - Source选择 "Deploy from a branch"
   - Branch选择 "main"
   - Folder选择 "/ (root)"
   - 点击 "Save"

4. **等待部署**
   - GitHub会自动构建您的网站
   - 通常需要1-2分钟

5. **获取访问链接**
   - 部署完成后，您会看到绿色提示
   - 您的网站地址将是：`https://您的用户名.github.io/仓库名`

### 第四步：访问您的游戏

1. **在电脑上测试**
   - 打开生成的GitHub Pages链接
   - 确保游戏正常运行

2. **在手机上测试**
   - 用手机浏览器访问同一链接
   - 测试触摸交互功能

## 📱 手机访问方式

部署完成后，您可以通过以下方式在手机上访问：

### 直接访问
- 在手机浏览器中输入：`https://您的用户名.github.io/仓库名`
- 建议添加到书签以便快速访问

### 分享给朋友
- 复制GitHub Pages链接
- 通过微信、QQ等分享给朋友
- 他们可以直接在手机上体验

## 🔧 更新游戏

如果您修改了游戏文件，需要重新上传：

```bash
# 在项目目录下执行
git add .
git commit -m "更新游戏功能"
git push origin main
```

GitHub Pages会自动更新，通常1-2分钟后新版本就会生效。

## 📋 完整文件列表

确保您的仓库包含以下文件：
- ✅ `index.html` - 主页面
- ✅ `styles.css` - 样式文件
- ✅ `script.js` - 游戏逻辑
- ✅ `README.md` - 说明文档

## 🌟 部署完成后的优势

1. **免费托管** - GitHub Pages完全免费
2. **HTTPS安全** - 自动提供SSL证书
3. **全球CDN** - 访问速度快
4. **版本控制** - 可以追踪所有更改
5. **移动友好** - 自动适配手机浏览器

## 🎯 示例仓库名和链接格式

- 仓库名：`space-mission-2045`
- GitHub Pages链接：`https://您的用户名.github.io/space-mission-2045`

现在您就可以在任何设备上访问您的沉浸式航天员体验游戏了！🌌✨
