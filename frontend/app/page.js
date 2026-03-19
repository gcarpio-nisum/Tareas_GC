import Board from '../components/Board';

export const metadata = {
  title: 'Kanban MVP',
  description: 'A simple, elegant Kanban board MVP',
};

export default function Home() {
  return (
    <main>
      <Board />
    </main>
  );
}
