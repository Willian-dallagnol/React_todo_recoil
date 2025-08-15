import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';

export default function App() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>To-do List com Recoil</h1>
      <TodoForm />
      <TodoFilters />
      <TodoList />
    </div>
  );
}
