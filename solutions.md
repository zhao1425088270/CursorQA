# 文件夹表和文件表ID冲突解决方案

## 问题描述
前端点击事件使用字段id，但文件夹表和文件表公用点击事件，它们的id可能存在相同，需要区分处理。

## 解决方案

### 方案1：复合键（推荐）
使用类型 + ID 的组合来唯一标识项目

### 方案2：命名空间前缀
为不同类型的ID添加前缀

### 方案3：数据属性区分
使用HTML数据属性来区分类型

### 方案4：事件委托分离
为不同类型使用不同的事件处理器

## 实现示例
查看以下文件获取具体实现：
- `composite-key-solution.html` - 复合键解决方案
- `namespace-solution.html` - 命名空间解决方案  
- `data-attribute-solution.html` - 数据属性解决方案
- `event-delegation-solution.html` - 事件委托解决方案