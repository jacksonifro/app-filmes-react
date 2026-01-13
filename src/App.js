
import RoutesApp from './routes';
import { ToastContainer, toast } from 'react-toastify';


function App() {
  return (
    <div className="Aplicativo">
      <ToastContainer autoClose={3000} />
      <RoutesApp />
    </div>
  );
}

export default App;
