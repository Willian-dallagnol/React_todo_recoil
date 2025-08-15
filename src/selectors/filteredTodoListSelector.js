import { selector } from 'recoil';
import { todoListState } from '../atoms/todoListAtom';
import { todoListFilterState } from '../atoms/todoListFilterAtom';

export const filteredTodoListState = selector({
  key: 'filteredTodoListState',
  get: ({ get }) => {
    const filter = get(todoListFilterState);
    const list = get(todoListState);

    switch (filter) {
      case 'completed':
        return list.filter(item => item.completed);
      case 'pending':
        return list.filter(item => !item.completed);
      default:
        return list;
    }
  }
});
