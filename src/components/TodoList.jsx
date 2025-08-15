import { useRecoilValue } from 'recoil';
import { filteredTodoListState } from '../selectors/filteredTodoListSelector';
import TodoItem from './TodoItem';

export default function TodoList() {
  const list = useRecoilValue(filteredTodoListState);

  return (
    <ul>
      {list.map(item => (
        <TodoItem key={item.id} item={item} />
      ))}
    </ul>
  );
}
