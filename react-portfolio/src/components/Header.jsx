function Header() {
  return (
    <header
      class="p-3 mb-2 bg-dark
     text-white"
    >
      <h1>Alaina Barnes</h1>
      <p>Web Development Student</p>
      <nav>
        <ul class="nav justify-content-center">
          <li class="nav-item">
            <a class="nav-link" aria-current="page" href="#about">
              About
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#projects">
              Projects
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#skills">
              Skills
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#experience">
              Experience
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
