import pandas as pd

# 读取Excel文件
try:
    df = pd.read_excel('固体物理习题.xlsx')
    print("Excel文件读取成功！")
    print("\n总行数:", len(df))
    
    # 提取有效列
    valid_columns = ['编号', '题型', '题目', '答案', '详细解析']
    df_valid = df[valid_columns].dropna(subset=['题目'])
    
    print("\n有效题目数:", len(df_valid))
    print("\n题目类型分布:")
    print(df_valid['题型'].value_counts())
    
    # 打印前20个题目示例
    print("\n前20个题目示例:")
    for i, row in df_valid.head(20).iterrows():
        print(f"\n{i+1}. 编号: {row['编号']}")
        print(f"   题型: {row['题型']}")
        print(f"   题目: {row['题目']}")
        print(f"   答案: {row['答案']}")
        print(f"   解析: {row['详细解析']}")
        print("-" * 50)
        
except Exception as e:
    print("读取Excel文件失败:", str(e))
