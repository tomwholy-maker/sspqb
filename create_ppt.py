from pptx import Presentation

# 创建一个新的PowerPoint演示文稿
prs = Presentation()

# 标题幻灯片
slide_layout = prs.slide_layouts[0]  # 标题幻灯片布局
slide = prs.slides.add_slide(slide_layout)
title = slide.shapes.title
title.text = "固体物理题库项目工作汇报"
subtitle = slide.placeholders[1]
subtitle.text = "2026年3月29日"

# 工作内容概述幻灯片
slide_layout = prs.slide_layouts[1]  # 标题和内容布局
slide = prs.slides.add_slide(slide_layout)
title = slide.shapes.title
title.text = "工作内容概述"
content = slide.placeholders[1]
content.text = "1. 读取Excel习题并添加到题库\n2. 优化响应式设计，适配手机\n3. 转换为PWA应用\n4. 尝试部署到网络服务器"

# 读取Excel习题并添加到题库幻灯片
slide = prs.slides.add_slide(slide_layout)
title = slide.shapes.title
title.text = "读取Excel习题并添加到题库"
content = slide.placeholders[1]
content.text = "- 读取用户上传的Excel习题文件\n- 分析习题内容，包括填空题、选择题、简答题等\n- 将习题转换为适合题库系统的JSON格式\n- 添加到现有的题库中，扩展题库内容"

# 优化响应式设计幻灯片
slide = prs.slides.add_slide(slide_layout)
title = slide.shapes.title
title.text = "优化响应式设计，适配手机"
content = slide.placeholders[1]
content.text = "- 添加媒体查询断点，适配不同屏幕尺寸\n- 优化导航按钮布局，在移动端变为垂直排列\n- 调整字体大小、间距等样式，确保在小屏幕上的可读性\n- 增加触摸设备优化，确保按钮有足够的点击区域"

# 转换为PWA应用幻灯片
slide = prs.slides.add_slide(slide_layout)
title = slide.shapes.title
title.text = "转换为PWA应用"
content = slide.placeholders[1]
content.text = "- 创建manifest.json配置文件\n- 编写service-worker.js实现离线缓存\n- 添加必要的meta标签和图标\n- 生成应用图标，支持不同尺寸"

# 尝试部署到网络服务器幻灯片
slide = prs.slides.add_slide(slide_layout)
title = slide.shapes.title
title.text = "尝试部署到网络服务器"
content = slide.placeholders[1]
content.text = "- 尝试使用Vercel部署\n- 尝试使用Netlify部署\n- 尝试使用Surge部署\n- 准备部署所需的配置文件"

# 保存演示文稿
prs.save('固体物理题库项目工作汇报.pptx')
print("PPT文件已生成：固体物理题库项目工作汇报.pptx")
