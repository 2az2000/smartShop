import { Banner } from '@/components/banner';
import './page.css';
import Welcome from '@/components/Welcome';

export default function Home() {
  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <Banner />
      <Welcome />
    </div>
  );
}
