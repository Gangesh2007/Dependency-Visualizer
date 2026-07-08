import { Toaster } from 'sonner';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <>
      <Dashboard />
      <Toaster theme="dark" position="bottom-right" />
    </>
  );
}

export default App;
