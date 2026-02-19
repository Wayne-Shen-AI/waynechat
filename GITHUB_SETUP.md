# GitHub 代码同步指南

## 📦 本地仓库已初始化

本地 Git 仓库已成功初始化，并完成首次提交：
- ✅ 创建了 `.gitignore` 文件
- ✅ 已提交所有项目文件（36 个文件，5067 行代码）
- ✅ 提交信息：Initial commit with security disguise system

---

## 🚀 推送到 GitHub 的步骤

### 方法一：使用 GitHub CLI（推荐）

如果已安装 `gh` CLI 工具：

```bash
# 1. 登录 GitHub（如果未登录）
gh auth login

# 2. 创建远程仓库并推送
gh repo create waynechat --public --source=. --remote=origin --push
```

### 方法二：手动创建仓库

#### 步骤 1：在 GitHub 上创建新仓库

1. 访问 https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `waynechat`
   - **Description**: WeChat-Bridge-Web MVP - 微信消息管理系统（带安全伪装）
   - **Visibility**: 选择 Public 或 Private
   - ⚠️ **不要勾选** "Add a README file"（我们已经有了）
   - ⚠️ **不要勾选** "Add .gitignore"（我们已经有了）

3. 点击 "Create repository"

#### 步骤 2：关联远程仓库并推送

创建仓库后，GitHub 会显示推送命令，执行以下命令：

```bash
# 进入项目目录
cd "/Users/wayneshen/Coding项目/Catpaw/waynechat"

# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/waynechat.git

# 推送代码到 GitHub
git push -u origin main
```

**示例**（假设你的用户名是 `wayneshen`）：
```bash
git remote add origin https://github.com/wayneshen/waynechat.git
git push -u origin main
```

---

## 🔐 认证方式

### 选项 1：使用 Personal Access Token（推荐）

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token" → "Generate new token (classic)"
3. 设置权限：
   - `repo` - 完整的仓库访问权限
4. 复制生成的 token
5. 推送时，使用 token 作为密码：
   ```bash
   Username: YOUR_USERNAME
   Password: ghp_xxxxxxxxxxxxxxxxxxxx（你的 token）
   ```

### 选项 2：使用 SSH Key

如果已配置 SSH Key，使用 SSH URL：
```bash
git remote add origin git@github.com:YOUR_USERNAME/waynechat.git
git push -u origin main
```

---

## 📝 后续同步命令

完成初次推送后，日常使用以下命令：

```bash
# 查看修改状态
git status

# 添加修改的文件
git add .

# 提交修改
git commit -m "描述你的修改内容"

# 推送到 GitHub
git push
```

---

## 🔧 配置 Git 用户信息（可选）

如果看到用户名/邮箱配置提示，可以执行：

```bash
# 配置全局用户信息
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 修正当前提交的作者信息
git commit --amend --reset-author --no-edit
```

---

## 📋 仓库信息

- **本地分支**: main
- **文件总数**: 36 个
- **代码行数**: 5067 行
- **首次提交**: fb4ef01

---

## ⚠️ 安全提醒

由于项目包含安全伪装功能，建议：

1. **仓库设为 Private**（如果不想公开）
2. 在 README.md 中不要过度宣传"伪装"功能
3. 确保 `.env` 文件已被 `.gitignore` 忽略
4. 不要提交敏感信息（密码、API Key 等）

---

## 🆘 常见问题

### Q: 推送时提示 "remote: Repository not found"
A: 检查远程仓库 URL 是否正确，或者仓库是否已创建

### Q: 推送时提示认证失败
A: 使用 Personal Access Token 而不是密码，或配置 SSH Key

### Q: 推送时提示 "Updates were rejected"
A: 先执行 `git pull origin main` 拉取远程更改

---

## ✅ 验证推送成功

推送成功后：
1. 访问 `https://github.com/YOUR_USERNAME/waynechat`
2. 应该能看到所有文件和提交记录
3. README.md 会自动显示在仓库首页
