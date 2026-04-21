import { fireEvent, render, screen } from '@testing-library/react';
import { EventSearch } from '@/components/eventSearch/EventSearch';

jest.mock('@/api/kudago', () => ({
  searchKudaGoEvents: jest.fn().mockResolvedValue([{ id: 1, title: 'Concert' }])
}));

describe('search title module', () => {
  test('updates input value', () => {
    const onSelect = jest.fn();
    render(<EventSearch value="" onSelect={onSelect} />);
    fireEvent.change(screen.getByPlaceholderText('Search event title...'), {
      target: { value: 'Con' }
    });
    expect(onSelect).toHaveBeenCalledWith('Con');
  });
});
