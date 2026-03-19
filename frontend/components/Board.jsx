"use client";
import React, { useState, useEffect } from 'react';
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates, arrayMove } from '@dnd-kit/sortable';
import Column from './Column';
import KanbanCard from './KanbanCard';

const initialItems = {
  columns: [
    { id: 'col-1', title: 'To Do' },
    { id: 'col-2', title: 'Doing' },
    { id: 'col-3', title: 'Review' },
    { id: 'col-4', title: 'Testing' },
    { id: 'col-5', title: 'Done' }
  ],
  cards: [
    { id: 'card-1', columnId: 'col-1', title: 'Design System', details: 'Setup the CSS framework' },
    { id: 'card-2', columnId: 'col-1', title: 'Drag and Drop', details: 'Implement dnd-kit for cards' },
    { id: 'card-3', columnId: 'col-2', title: 'Next.js App', details: 'Create initial structure' }
  ]
};

export default function Board() {
  const [columns, setColumns] = useState(initialItems.columns);
  const [cards, setCards] = useState(initialItems.cards);
  const [activeCard, setActiveCard] = useState(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleAddCard = (columnId, title, details) => {
    const newCard = {
      id: `card-${Date.now()}`,
      columnId,
      title,
      details: details || ''
    };
    setCards([...cards, newCard]);
  };

  const handleDeleteCard = (cardId) => {
    setCards(cards.filter(c => c.id !== cardId));
  };

  const handleRenameColumn = (columnId, newTitle) => {
    setColumns(columns.map(col => 
      col.id === columnId ? { ...col, title: newTitle || col.title } : col
    ));
  };

  const handleDragStart = (event) => {
    const { active } = event;
    const card = cards.find(c => c.id === active.id);
    setActiveCard(card);
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveACard = active.data.current?.type === 'Card';
    const isOverACard = over.data.current?.type === 'Card';
    const isOverAColumn = over.data.current?.type === 'Column';

    if (!isActiveACard) return;

    setCards((prevCards) => {
      const activeIndex = prevCards.findIndex(c => c.id === activeId);
      const overIndex = prevCards.findIndex(c => c.id === overId);

      if (isOverACard) {
        if (prevCards[activeIndex].columnId !== prevCards[overIndex].columnId) {
          const newCards = [...prevCards];
          newCards[activeIndex] = { ...newCards[activeIndex], columnId: prevCards[overIndex].columnId };
          return arrayMove(newCards, activeIndex, overIndex);
        }
      }

      if (isOverAColumn) {
        if (prevCards[activeIndex].columnId !== overId) {
          const newCards = [...prevCards];
          newCards[activeIndex] = { ...newCards[activeIndex], columnId: overId };
          return arrayMove(newCards, activeIndex, activeIndex);
        }
      }

      return prevCards;
    });
  };

  const handleDragEnd = (event) => {
    setActiveCard(null);
    const { active, over } = event;
    if (!over) return;
    
    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveACard = active.data.current?.type === 'Card';
    const isOverACard = over.data.current?.type === 'Card';

    if (isActiveACard && isOverACard) {
      setCards((prevCards) => {
        const activeIndex = prevCards.findIndex(c => c.id === activeId);
        const overIndex = prevCards.findIndex(c => c.id === overId);
        
        if (prevCards[activeIndex].columnId === prevCards[overIndex].columnId) {
          return arrayMove(prevCards, activeIndex, overIndex);
        }
        return prevCards;
      });
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className="board-container">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        {columns.map((col) => (
          <Column
            key={col.id}
            column={col}
            cards={cards.filter((c) => c.columnId === col.id)}
            onAddCard={handleAddCard}
            onDeleteCard={handleDeleteCard}
            onRenameColumn={handleRenameColumn}
          />
        ))}
        <DragOverlay>
          {activeCard ? <KanbanCard card={activeCard} onDelete={() => {}} /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
