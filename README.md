# Laura Chen — Marketing Portfolio

纯静态 HTML/CSS/JavaScript 网站。无需 npm、无需框架、无需服务器或付费套餐。

## 在电脑上预览
解压 ZIP，双击 index.html。字体使用 Google Fonts（联网加载，失败时自动使用系统字体）。首页摄影为 AI 生成的示意图，不代表本人或本人拍摄的照片；项目封面为原创排版示意，而非真实交付物。

## 免费发布到 GitHub Pages
1. 登录 GitHub，点击右上角 + → New repository。
2. 如果是自己的主站且尚未创建同名仓库，Repository name 填你的 GitHub 用户名.github.io（例如 lchen636.github.io），选择 Public，Create repository。也可用 portfolio 作为项目名，网址将是 https://用户名.github.io/portfolio/。
3. 解压 ZIP。在仓库中选择 uploading an existing file（已有文件）或 Add file → Upload files。上传解压后的文件和 assets 文件夹，让 index.html、style.css、script.js、resume.html、assets 位于仓库根目录，不要把 ZIP 或外层目录上传。点击 Commit changes。
4. 仓库 Settings → Pages → Build and deployment → Source 选择 Deploy from a branch，Branch 选择 main 和 / (root)，Save。
5. 等待几分钟，在 Pages 页面看到 Visit site 后，即可访问。自带 github.io 免费网址、无平台广告。公开仓库中所有上传内容均可能被任何人查看。
6. 若购买了独立域名，可在 Settings → Pages 的 Custom domain 设置，再按 GitHub 提示配置域名 DNS；绑定本身免费，域名注册通常要付费。

官方说明：https://docs.github.com/en/pages/quickstart

## 如何更新
- index.html：个人介绍、首页文字、项目卡片、经历和教育。
- style.css：颜色、字体及布局。开头的 CSS variables 控制整体配色。
- assets/hero.jpg：当前为示意摄影。替换为自己的横幅照片，修改 HTML 对应 alt 文本；About 部分可改成独立 portrait.jpg。替换后删除相应示意图标注。
- script.js：顶部 profile 设置填 email、linkedin（完整 HTTPS URL）、resumePdf（例如 assets/resume.pdf）；其余 projects 对象包含各案例详情。
- resume.html：目前是基于已知真实背景的简历概要，可点击 Print / Save as PDF。请上传正式 PDF 到 assets 并设置 resumePdf。
- 在 GitHub 页面编辑或上传替换文件，Commit changes；Pages 会自动重新部署，网址不变。

## 发布前检查
- 核对教育、经历日期和所有项目叙述。
- 调整项目卡片封面，替换为有权公开的真实作品；补充真实成果及项目链接，并删除不再需要的示意标注。
- 填写联系方式，替换正式简历 PDF；不要上传私人地址或未经授权的内部资料。
- 静态站点没有后台：Email 链接会打开访客邮件客户端，不会自动提交表单。默认没有第三方分析工具。
- 本站使用相对路径，可部署到 GitHub Pages 的用户站或项目站。

## 可视化编辑（Pages CMS，推荐）
此版本已经附带 .pages.yml 和 content/ 下的六个 JSON 文件。部署到 GitHub 后，网站会自动读取这些文件，不需要修改代码。
1. 上传 ZIP 解压后的所有内容到 lchen636/lchen636.github.io 的根目录，包括隐藏文件 .pages.yml 和 .nojekyll（Mac Finder 按 Command + Shift + . 显示隐藏文件）。
2. 在 GitHub Settings → Pages 选择 main / (root)，保存，等待部署。
3. 打开 https://app.pagescms.org/ ，通过 GitHub 登录。安装 Pages CMS GitHub App，选择 Only select repositories，并只授权 lchen636.github.io。
4. 选择 lchen636/lchen636.github.io 和 main 分支。侧栏将显示 Home & Introduction、About Me、Projects & Case Studies、Experience & Resume、Contact、Visual Design。
5. 进入任一栏目填写内容并保存。CMS 会把变更提交到 GitHub，Pages 会重新部署。等待完成后刷新 https://lchen636.github.io/ 检查内容。
6. 图片与 PDF 通过 CMS 上传到 assets。只上传可公开发布的作品和联系方式；此仓库是公开仓库。替换真实图片后请编辑相应说明及示意图片标注。
7. Projects 的项目列表支持增加和删除项目；每项包含标题、分类、封面、描述、详情及成果。关于和工作经历也支持编辑列表。颜色使用六位十六进制色值（如 #F5E2E5）。

注意：CMS 登录和仓库授权尚未完成，需要你首次登录授权。基础编辑和媒体功能不需要 Pages CMS Pro。CMS 中的保存会触发 GitHub Pages 部署，不是实时发布。ChatGPT 原先的私有预览不会自动读取你独立 GitHub 仓库中的变更；请以公开 GitHub 版本作为日常编辑后的正式网站。
