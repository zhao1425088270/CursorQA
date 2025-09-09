// React 实现示例：文件夹和文件ID冲突解决方案
import React, { useState, useCallback } from 'react';

// 复合键方案的React实现
const FileSystemExplorer = () => {
    const [selectedItem, setSelectedItem] = useState(null);
    
    // 示例数据
    const folders = [
        { id: 1, name: '文档', path: '/documents' },
        { id: 2, name: '图片', path: '/images' },
        { id: 3, name: '下载', path: '/downloads' }
    ];
    
    const files = [
        { id: 1, name: 'readme.txt', size: 1024, type: 'text' },
        { id: 2, name: 'photo.jpg', size: 2048, type: 'image' },
        { id: 3, name: 'document.pdf', size: 4096, type: 'pdf' }
    ];

    // 复合键生成和解析
    const generateCompositeKey = useCallback((type, id) => {
        return `${type}_${id}`;
    }, []);

    const parseCompositeKey = useCallback((compositeKey) => {
        const [type, id] = compositeKey.split('_');
        return { type, id: parseInt(id) };
    }, []);

    // 统一的点击处理
    const handleItemClick = useCallback((compositeKey) => {
        const { type, id } = parseCompositeKey(compositeKey);
        
        if (type === 'folder') {
            const folder = folders.find(f => f.id === id);
            setSelectedItem({
                type: 'folder',
                id,
                name: folder.name,
                path: folder.path,
                action: '展开文件夹'
            });
            console.log(`打开文件夹: ${folder.name}`);
        } else if (type === 'file') {
            const file = files.find(f => f.id === id);
            setSelectedItem({
                type: 'file',
                id,
                name: file.name,
                size: file.size,
                action: '打开文件'
            });
            console.log(`打开文件: ${file.name}`);
        }
    }, [folders, files, parseCompositeKey]);

    // 文件夹组件
    const FolderItem = ({ folder }) => {
        const compositeKey = generateCompositeKey('folder', folder.id);
        
        return (
            <div 
                className="item folder-item"
                onClick={() => handleItemClick(compositeKey)}
                style={{
                    padding: '10px',
                    margin: '5px 0',
                    backgroundColor: '#e8f5e8',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                📁 {folder.name} (ID: {folder.id})
                <div style={{ fontSize: '0.8em', color: '#666' }}>
                    复合键: {compositeKey}
                </div>
            </div>
        );
    };

    // 文件组件
    const FileItem = ({ file }) => {
        const compositeKey = generateCompositeKey('file', file.id);
        
        return (
            <div 
                className="item file-item"
                onClick={() => handleItemClick(compositeKey)}
                style={{
                    padding: '10px',
                    margin: '5px 0',
                    backgroundColor: '#f5e8f5',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                📄 {file.name} (ID: {file.id})
                <div style={{ fontSize: '0.8em', color: '#666' }}>
                    复合键: {compositeKey} | 大小: {file.size} bytes
                </div>
            </div>
        );
    };

    return (
        <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
            <h1>React 文件系统浏览器示例</h1>
            <p>使用复合键解决ID冲突问题</p>
            
            <div style={{ marginBottom: '20px' }}>
                <h3>文件夹列表</h3>
                {folders.map(folder => (
                    <FolderItem key={`folder_${folder.id}`} folder={folder} />
                ))}
            </div>

            <div style={{ marginBottom: '20px' }}>
                <h3>文件列表</h3>
                {files.map(file => (
                    <FileItem key={`file_${file.id}`} file={file} />
                ))}
            </div>

            {selectedItem && (
                <div style={{
                    padding: '15px',
                    backgroundColor: '#f0f0f0',
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                }}>
                    <h4>选中的项目</h4>
                    <p><strong>类型:</strong> {selectedItem.type}</p>
                    <p><strong>ID:</strong> {selectedItem.id}</p>
                    <p><strong>名称:</strong> {selectedItem.name}</p>
                    {selectedItem.path && <p><strong>路径:</strong> {selectedItem.path}</p>}
                    {selectedItem.size && <p><strong>大小:</strong> {selectedItem.size} bytes</p>}
                    <p><strong>操作:</strong> {selectedItem.action}</p>
                </div>
            )}
        </div>
    );
};

// Hook 版本的实现
const useItemHandler = () => {
    const generateCompositeKey = useCallback((type, id) => {
        return `${type}_${id}`;
    }, []);

    const parseCompositeKey = useCallback((compositeKey) => {
        const [type, id] = compositeKey.split('_');
        return { type, id: parseInt(id) };
    }, []);

    const createClickHandler = useCallback((type, id, onFolderClick, onFileClick) => {
        return () => {
            if (type === 'folder') {
                onFolderClick?.(id);
            } else if (type === 'file') {
                onFileClick?.(id);
            }
        };
    }, []);

    return {
        generateCompositeKey,
        parseCompositeKey,
        createClickHandler
    };
};

// TypeScript 版本的类型定义
/*
interface Folder {
    id: number;
    name: string;
    path: string;
}

interface File {
    id: number;
    name: string;
    size: number;
    type: string;
}

type ItemType = 'folder' | 'file';

interface SelectedItem {
    type: ItemType;
    id: number;
    name: string;
    path?: string;
    size?: number;
    action: string;
}
*/

export default FileSystemExplorer;