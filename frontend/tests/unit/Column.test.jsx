import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Column from '../../components/Column';
import { DndContext } from '@dnd-kit/core';

const MockColumn = (props) => (
  <DndContext>
    <Column {...props} />
  </DndContext>
);

describe('Column component', () => {
  const mockColumn = { id: 'col-1', title: 'Test Column' };
  const mockCards = [
    { id: 'card-1', title: 'Card 1', details: 'Detail 1' },
  ];

  it('renders column title and cards', () => {
    render(<MockColumn column={mockColumn} cards={mockCards} onAddCard={vi.fn()} onDeleteCard={vi.fn()} onRenameColumn={vi.fn()} />);
    expect(screen.getByText('Test Column')).toBeInTheDocument();
    expect(screen.getByText('Card 1')).toBeInTheDocument();
  });

  it('handles rename', () => {
    const handleRename = vi.fn();
    render(<MockColumn column={mockColumn} cards={[]} onAddCard={vi.fn()} onDeleteCard={vi.fn()} onRenameColumn={handleRename} />);
    
    // Double click to edit
    fireEvent.doubleClick(screen.getByText('Test Column'));
    
    const input = screen.getByDisplayValue('Test Column');
    fireEvent.change(input, { target: { value: 'New Name' } });
    fireEvent.blur(input);
    
    expect(handleRename).toHaveBeenCalledWith('col-1', 'New Name');
  });
});
