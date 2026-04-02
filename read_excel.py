import pandas as pd

# 读取Excel文件
try:
    df = pd.read_excel('固体物理习题.xlsx')
    print("Excel文件读取成功！")
    print("\n列名:")
    print(df.columns.tolist())
    print("\n前10行数据:")
    print(df.head(10))
    print("\n总行数:", len(df))
except Exception as e:
    print("读取Excel文件失败:", str(e))
