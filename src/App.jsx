import './styles/global.css';
import './App.css';
import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isDancing, toggle } = useAnimation();

  return (
    <Layout>
      <DancingCat isDancing={isDancing} />
      <AnimationControls isDancing={isDancing} onToggle={toggle} />
    </Layout>
  );
}
