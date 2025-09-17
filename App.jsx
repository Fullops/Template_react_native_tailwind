import HelloWord from './components/HelloWord';
import { StatusBar } from 'expo-status-bar';

import './global.css';

export default function App() {
  return (
    <>
      <HelloWord />
      <StatusBar style="auto" />
    </>
  );
}
