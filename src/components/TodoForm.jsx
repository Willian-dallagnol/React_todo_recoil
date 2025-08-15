import { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { todoListState } from '../atoms/todoListAtom';

export default function TodoForm() {
  const [text, setText] = useState('');
  const setTodoList = useSetRecoilState(todoListState);

  const addItem = () => {
    if (text.trim() === '') return;
    setTodoList(oldList => [
      ...oldList,
      { id: Date.now(), text, completed: false }
    ]);
    setText('');
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Digite uma tarefa"
      />
      <button onClick={addItem}>Adicionar</button>
    </div>
  );
}
