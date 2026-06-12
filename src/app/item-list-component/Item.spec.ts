import { Item } from './Item';

describe('Item', () => {
  it('should create an instance with correct properties', () => {
    const item = new Item(1, 'Test Item', 99);
    expect(item.id).toBe(1);
    expect(item.name).toBe('Test Item');
    expect(item.price).toBe(99);
  });

  it('should allow updating properties', () => {
    const item = new Item(1, 'Original', 50);
    item.name = 'Updated';
    item.price = 75;
    expect(item.name).toBe('Updated');
    expect(item.price).toBe(75);
  });
});
