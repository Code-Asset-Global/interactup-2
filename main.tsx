import {createRoot} from 'react-dom/client';
import App from './App';
import Polish from './Polish';
import Gesture from './Gesture';
import './index.css';
createRoot(document.getElementById('root')!).render(<><App/><Polish/><Gesture/></>);
