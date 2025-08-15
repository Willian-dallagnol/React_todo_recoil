import { useRecoilState } from 'recoil';
import { todoListFilterState } from '../atoms/todoListFilterAtom';

export default function TodoFilters() {
  const [filter, setFilter] = useRecoilState(todoListFilterState);

  return (
    <div style={{ marginBottom: '1rem' }}>
      <button onClick={() => setFilter('all')} disabled={filter === 'all'}>Todas</button>
      <button onClick={() => setFilter('completed')} disabled={filter === 'completed'}>Concluídas</button>
      <button onClick={() => setFilter('pending')} disabled={filter === 'pending'}>Pendentes</button>
    </div>
  );
}
