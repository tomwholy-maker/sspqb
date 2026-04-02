import requests
import base64

# 生成图标
icon_sizes = [192, 512]
prompt = "固体物理题库图标，简洁现代风格，绿色主色调，包含原子或晶体结构元素"

for size in icon_sizes:
    url = f"https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt={prompt}&image_size=square"
    response = requests.get(url)
    
    if response.status_code == 200:
        with open(f'icon-{size}.png', 'wb') as f:
            f.write(response.content)
        print(f"已生成icon-{size}.png")
    else:
        print(f"生成icon-{size}.png失败")
