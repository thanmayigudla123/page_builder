import React from 'react';
import { useBuilderStore } from '../../store/useBuilderStore';

export const EditableText = ({ 
  tag: Tag = 'div', 
  className = '', 
  sectionId, 
  field, 
  index = null, 
  subField = null, 
  value,
  style = {}
}) => {
  const editorMode = useBuilderStore(state => state.editorMode);
  const updateContent = useBuilderStore(state => state.updateSectionContent);
  const setSelectedElement = useBuilderStore(state => state.setSelectedElement);
  const selectedElement = useBuilderStore(state => state.selectedElement);

  const isSelected = selectedElement && 
    selectedElement.sectionId === sectionId && 
    selectedElement.field === field && 
    selectedElement.index === index && 
    selectedElement.subField === subField;

  const handleBlur = (e) => {
    const text = e.target.innerText;
    updateContent(sectionId, field, text, index, subField);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      e.target.blur();
    }
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (editorMode === 'edit') {
      setSelectedElement({ sectionId, field, index, subField });
    }
  };

  return (
    <Tag
      contentEditable={editorMode === 'edit'}
      suppressContentEditableWarning
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      style={style}
      className={`${className} ${editorMode === 'edit' ? 'editable-outline cursor-text' : ''} ${isSelected ? 'selected-element ring-2 ring-indigo-500 rounded px-1' : ''}`}
    >
      {value}
    </Tag>
  );
};
export default EditableText;
