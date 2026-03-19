"use client";
import React, { useState } from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import KanbanCard from './KanbanCard';

export default function Column({ column, cards, onAddCard, onDeleteCard, onRenameColumn }) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState(column.title);
  
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardDetails, setNewCardDetails] = useState('');

  const { setNodeRef } = useDroppable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
  });

  const handleRename = () => {
    setIsEditingTitle(false);
    if (title.trim() !== column.title) {
      onRenameColumn(column.id, title);
    }
  };

  const submitNewCard = () => {
    if (newCardTitle.trim()) {
      onAddCard(column.id, newCardTitle, newCardDetails);
      setNewCardTitle('');
      setNewCardDetails('');
      setIsAddingCard(false);
    }
  };

  return (
    <div className="column" data-testid={`column-${column.id}`}>
      <div className="column-header">
        {isEditingTitle ? (
          <input
            className="column-title-input"
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleRename();
            }}
            data-testid={`column-input-${column.id}`}
          />
        ) : (
          <span 
            onDoubleClick={() => setIsEditingTitle(true)}
            data-testid={`column-title-${column.id}`}
            className="column-title-text"
          >
            {column.title}
          </span>
        )}
      </div>
      <div 
        className="card-list" 
        data-testid={`card-list-${column.id}`}
        ref={setNodeRef}
      >
        <SortableContext items={cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          {cards.map((card) => (
            <KanbanCard key={card.id} card={card} onDelete={onDeleteCard} />
          ))}
        </SortableContext>
        
        {isAddingCard ? (
          <div className="add-card-form">
            <input 
              type="text" 
              placeholder="Card Title" 
              value={newCardTitle}
              onChange={e => setNewCardTitle(e.target.value)}
              className="add-card-input"
              autoFocus
            />
            <textarea 
              placeholder="Card Details" 
              value={newCardDetails}
              onChange={e => setNewCardDetails(e.target.value)}
              className="add-card-textarea"
            />
            <div className="add-card-actions">
              <button className="button-primary" onClick={submitNewCard}>Add</button>
              <button className="button-secondary" onClick={() => setIsAddingCard(false)}>Cancel</button>
            </div>
          </div>
        ) : (
          <button className="add-card-btn" onClick={() => setIsAddingCard(true)} data-testid={`add-card-${column.id}`}>
            + Add Card
          </button>
        )}
      </div>
    </div>
  );
}
