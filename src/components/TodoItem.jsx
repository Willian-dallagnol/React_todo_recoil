import { useRecoilState } from 'recoil';
import { todoListState } from '../atoms/todoListAtom';

export default function TodoItem({ item }) {
  const [list, setList] = useRecoilState(todoListState);

  const toggleComplete = () => {
    setList(list.map(t => t.id === item.id ? { ...t, completed: !t.completed } : t));
  };

  const removeItem = () => {
    setList(list.filter(t => t.id !== item.id));
  };

  return (
    <li>
      <input type="checkbox" checked={item.completed} onChange={toggleComplete} />
      <span style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>
        {item.text}
      </span>
      <button onClick={removeItem}>Remover</button>
    </li>
  );
}
