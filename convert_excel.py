import pandas as pd
import json

# 读取Excel文件
try:
    df = pd.read_excel('固体物理习题.xlsx')
    print("Excel文件读取成功！")
    
    # 提取有效列
    valid_columns = ['编号', '题型', '题目', '答案', '详细解析']
    df_valid = df[valid_columns].dropna(subset=['题目'])
    
    print("\n有效题目数:", len(df_valid))
    
    # 转换题目到题库格式
    converted_questions = []
    question_id = 1177  # 从现有题库的最后一个ID开始
    
    # 章节映射
    chapter_map = {
        '晶体结构': 1,
        '固体的结合': 2,
        '晶格振动': 3,
        '能带理论': 4,
        '电子运动': 5,
        '半导体': 6
    }
    
    # 难度映射
    difficulty_map = {
        'easy': '基础',
        'medium': '中等',
        'hard': '困难'
    }
    
    for i, row in df_valid.iterrows():
        # 分析题目内容，确定章节
        chapter = 1  # 默认第一章
        chapter_name = "第一章 晶体结构"
        
        # 根据题目内容判断章节
        content = row['题目']
        if '声子' in content or '晶格振动' in content or '热容' in content:
            chapter = 3
            chapter_name = "第三章 晶格振动与晶体的热学性质"
        elif '能带' in content or '费米' in content or '布里渊区' in content:
            chapter = 4
            chapter_name = "第四章 能带理论"
        elif '电子' in content or '有效质量' in content or '霍尔效应' in content:
            chapter = 5
            chapter_name = "第五章 晶体中电子在电场和磁场中的运动"
        elif '半导体' in content or 'p-n结' in content or '载流子' in content:
            chapter = 6
            chapter_name = "第六章 半导体晶体"
        elif '结合' in content or '键' in content or '能量' in content:
            chapter = 2
            chapter_name = "第二章 固体的结合"
        
        # 确定题目类型
        question_type = 'multiple'  # 默认选择题
        if row['题型'] in ['填空题', '简答题', '问答题', '计算题', '证明题', '作图题', '推导题']:
            question_type = 'essay'
        elif row['题型'] == '判断题':
            question_type = 'true_false'
        
        # 确定难度
        difficulty = 'medium'  # 默认中等
        difficulty_name = '中等'
        
        # 处理选项（如果是选择题）
        options = []
        answer = 0
        
        if question_type == 'multiple':
            # 尝试从答案中提取选项
            answer_text = str(row['答案'])
            if answer_text.startswith('A.'):
                answer = 0
            elif answer_text.startswith('B.'):
                answer = 1
            elif answer_text.startswith('C.'):
                answer = 2
            elif answer_text.startswith('D.'):
                answer = 3
            
            # 简单的选项生成（实际情况可能需要更复杂的处理）
            options = ['选项A', '选项B', '选项C', '选项D']
        
        # 创建题目对象
        question = {
            'id': question_id,
            'chapter': chapter,
            'chapterName': chapter_name,
            'difficulty': difficulty,
            'difficultyName': difficulty_name,
            'type': question_type,
            'title': row['题目'],
            'content': row['题目'],
            'options': options,
            'answer': answer,
            'explanation': str(row['详细解析']) if pd.notna(row['详细解析']) else '无'
        }
        
        converted_questions.append(question)
        question_id += 1
    
    # 保存为JSON文件
    with open('converted_questions.json', 'w', encoding='utf-8') as f:
        json.dump(converted_questions, f, ensure_ascii=False, indent=2)
    
    print("\n题目转换完成，已保存到 converted_questions.json 文件")
    print("转换的题目数:", len(converted_questions))
    
except Exception as e:
    print("处理Excel文件失败:", str(e))
