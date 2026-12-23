import { Navigate, useLocation } from 'react-router-dom';
import Experiences from '../components/Experiences';

export default function ExperiencesPage() {
  const { hash } = useLocation();
  if (hash === '#ridge-map') return <Navigate to="/map" replace/>;
  return <div className="page-spacer"><Experiences /></div>;
}
