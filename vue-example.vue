<!-- Vue.js 实现示例：文件夹和文件ID冲突解决方案 -->
<template>
  <div class="file-system-explorer">
    <h1>Vue 文件系统浏览器示例</h1>
    <p>使用复合键解决ID冲突问题</p>
    
    <!-- 文件夹列表 -->
    <div class="section">
      <h3>文件夹列表</h3>
      <div 
        v-for="folder in folders" 
        :key="generateCompositeKey('folder', folder.id)"
        class="item folder-item"
        @click="handleItemClick('folder', folder.id)"
      >
        📁 {{ folder.name }} (ID: {{ folder.id }})
        <div class="item-info">
          复合键: {{ generateCompositeKey('folder', folder.id) }}
        </div>
      </div>
    </div>

    <!-- 文件列表 -->
    <div class="section">
      <h3>文件列表</h3>
      <div 
        v-for="file in files" 
        :key="generateCompositeKey('file', file.id)"
        class="item file-item"
        @click="handleItemClick('file', file.id)"
      >
        📄 {{ file.name }} (ID: {{ file.id }})
        <div class="item-info">
          复合键: {{ generateCompositeKey('file', file.id) }} | 大小: {{ file.size }} bytes
        </div>
      </div>
    </div>

    <!-- 选中项目信息 -->
    <div v-if="selectedItem" class="selected-item">
      <h4>选中的项目</h4>
      <p><strong>类型:</strong> {{ selectedItem.type }}</p>
      <p><strong>ID:</strong> {{ selectedItem.id }}</p>
      <p><strong>名称:</strong> {{ selectedItem.name }}</p>
      <p v-if="selectedItem.path"><strong>路径:</strong> {{ selectedItem.path }}</p>
      <p v-if="selectedItem.size"><strong>大小:</strong> {{ selectedItem.size }} bytes</p>
      <p><strong>操作:</strong> {{ selectedItem.action }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FileSystemExplorer',
  data() {
    return {
      selectedItem: null,
      folders: [
        { id: 1, name: '系统文件', path: '/system' },
        { id: 2, name: '用户文档', path: '/documents' },
        { id: 3, name: '临时文件', path: '/temp' }
      ],
      files: [
        { id: 1, name: 'config.ini', size: 512, type: 'config' },
        { id: 2, name: 'data.json', size: 1024, type: 'data' },
        { id: 3, name: 'log.txt', size: 2048, type: 'log' }
      ]
    };
  },
  methods: {
    // 生成复合键
    generateCompositeKey(type, id) {
      return `${type}_${id}`;
    },
    
    // 解析复合键
    parseCompositeKey(compositeKey) {
      const [type, id] = compositeKey.split('_');
      return { type, id: parseInt(id) };
    },
    
    // 统一的点击处理
    handleItemClick(type, id) {
      const compositeKey = this.generateCompositeKey(type, id);
      console.log(`点击项目: ${compositeKey}`);
      
      if (type === 'folder') {
        this.handleFolderClick(id);
      } else if (type === 'file') {
        this.handleFileClick(id);
      }
    },
    
    // 文件夹点击处理
    handleFolderClick(folderId) {
      const folder = this.folders.find(f => f.id === folderId);
      if (folder) {
        this.selectedItem = {
          type: 'folder',
          id: folderId,
          name: folder.name,
          path: folder.path,
          action: '展开文件夹内容'
        };
        
        // 文件夹特定的业务逻辑
        this.loadFolderContents(folderId);
      }
    },
    
    // 文件点击处理
    handleFileClick(fileId) {
      const file = this.files.find(f => f.id === fileId);
      if (file) {
        this.selectedItem = {
          type: 'file',
          id: fileId,
          name: file.name,
          size: file.size,
          action: '打开文件内容'
        };
        
        // 文件特定的业务逻辑
        this.openFile(fileId);
      }
    },
    
    // 加载文件夹内容
    loadFolderContents(folderId) {
      console.log(`加载文件夹内容: ${folderId}`);
      // 这里可以调用API获取文件夹内容
      // this.$http.get(`/api/folders/${folderId}/contents`)
    },
    
    // 打开文件
    openFile(fileId) {
      console.log(`打开文件: ${fileId}`);
      // 这里可以调用API获取文件内容
      // this.$http.get(`/api/files/${fileId}`)
    }
  },
  
  computed: {
    // 所有项目的复合键列表
    allCompositeKeys() {
      const folderKeys = this.folders.map(f => this.generateCompositeKey('folder', f.id));
      const fileKeys = this.files.map(f => this.generateCompositeKey('file', f.id));
      return [...folderKeys, ...fileKeys];
    }
  },
  
  mounted() {
    console.log('Vue 文件系统浏览器已初始化');
    console.log('所有复合键:', this.allCompositeKeys);
  }
};
</script>

<!-- Composition API 版本 -->
<script setup>
// 如果使用 Vue 3 Composition API
/*
import { ref, computed, onMounted } from 'vue';

const selectedItem = ref(null);
const folders = ref([
  { id: 1, name: '系统文件', path: '/system' },
  { id: 2, name: '用户文档', path: '/documents' },
  { id: 3, name: '临时文件', path: '/temp' }
]);
const files = ref([
  { id: 1, name: 'config.ini', size: 512, type: 'config' },
  { id: 2, name: 'data.json', size: 1024, type: 'data' },
  { id: 3, name: 'log.txt', size: 2048, type: 'log' }
]);

// 复合键相关方法
const generateCompositeKey = (type, id) => `${type}_${id}`;
const parseCompositeKey = (compositeKey) => {
  const [type, id] = compositeKey.split('_');
  return { type, id: parseInt(id) };
};

// 点击处理方法
const handleItemClick = (type, id) => {
  const compositeKey = generateCompositeKey(type, id);
  console.log(`点击项目: ${compositeKey}`);
  
  if (type === 'folder') {
    handleFolderClick(id);
  } else if (type === 'file') {
    handleFileClick(id);
  }
};

const handleFolderClick = (folderId) => {
  const folder = folders.value.find(f => f.id === folderId);
  if (folder) {
    selectedItem.value = {
      type: 'folder',
      id: folderId,
      name: folder.name,
      path: folder.path,
      action: '展开文件夹内容'
    };
    loadFolderContents(folderId);
  }
};

const handleFileClick = (fileId) => {
  const file = files.value.find(f => f.id === fileId);
  if (file) {
    selectedItem.value = {
      type: 'file',
      id: fileId,
      name: file.name,
      size: file.size,
      action: '打开文件内容'
    };
    openFile(fileId);
  }
};

const loadFolderContents = (folderId) => {
  console.log(`加载文件夹内容: ${folderId}`);
};

const openFile = (fileId) => {
  console.log(`打开文件: ${fileId}`);
};

// 计算属性
const allCompositeKeys = computed(() => {
  const folderKeys = folders.value.map(f => generateCompositeKey('folder', f.id));
  const fileKeys = files.value.map(f => generateCompositeKey('file', f.id));
  return [...folderKeys, ...fileKeys];
});

onMounted(() => {
  console.log('Vue 3 文件系统浏览器已初始化');
  console.log('所有复合键:', allCompositeKeys.value);
});
*/
</script>

<style scoped>
.file-system-explorer {
  max-width: 800px;
  margin: 20px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.section {
  margin-bottom: 30px;
}

.item {
  padding: 10px;
  margin: 5px 0;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.item:hover {
  background-color: #f5f5f5;
}

.folder-item {
  background-color: #e8f5e8;
}

.file-item {
  background-color: #f5e8f5;
}

.item-info {
  font-size: 0.8em;
  color: #666;
  margin-top: 5px;
}

.selected-item {
  padding: 15px;
  background-color: #f0f0f0;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-top: 20px;
}

h3 {
  color: #333;
  border-bottom: 2px solid #ddd;
  padding-bottom: 5px;
}

h4 {
  margin-top: 0;
  color: #555;
}
</style>