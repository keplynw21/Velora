
import Icon from './Icon';

function Sidebar() {
  return (
    <nav className="sidebar">
      <div className="sidebar-item">
        <Icon name="home" size={20} />
        <span>Dashboard</span>
      </div>

      <div className="sidebar-item">
        <Icon name="wallet" size={20} />
        <span>Budget</span>
      </div>

      <div className="sidebar-item">
        <Icon name="chart" size={20} />
        <span>Investments</span>
      </div>
    </nav>
  );
}

export default Sidebar;
