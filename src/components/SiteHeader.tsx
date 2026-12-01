import { Container } from '@mantine/core';
import { NavLink } from 'react-router-dom';

function SiteHeader() {
  return (
    <header className="site-header">
      <Container size="lg" className="header-inner">
        <NavLink to="/" end className={({ isActive }) => `wordmark${isActive ? ' active' : ''}`} aria-label="Ian Sargent home">
          Ian Sargent
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/writing">Writing</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </Container>
    </header>
  );
}

export default SiteHeader;
