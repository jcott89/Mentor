import { RouterProvider } from 'react-router';
import { router } from './routes';
import { MobileFrame } from './components/MobileFrame';

function App() {
  return (
    <MobileFrame>
      <RouterProvider router={router} />
    </MobileFrame>
  );
}

export default App;