export default function Nav() {
  return (
    <header className='globalnav'>
      <div className='nav-inner'>
        <a href='/' className='brand'>
          Rajavel KS
        </a>
        <nav aria-label='Sections'>
          <a href='/#how'>How it works</a>
          <a href='/#work'>Work</a>
          <a href='/#experience'>Experience</a>
          <a href='/#contact'>Contact</a>
        </nav>
      </div>
    </header>
  );
}
