import './asides.css';
import Info from './components/content/info';
import Articule from './components/content/articule';

function Asides() {
  return (
    <div className="content">
      <Info />

      <div className="articles">
        <Articule />
        <Articule />
        <Articule />
      </div>
    </div>
  );
}

export default Asides;
