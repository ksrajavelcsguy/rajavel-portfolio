export default function Nav() {
  return (
    <header className='globalnav'>
      <div className='nav-inner'>
        <a href='/' className='brand'>
          Rajavel KS
        </a>
        <nav aria-label='Sections'>
          <a href='/#bring'>What I bring</a>
          <a href='/#work'>Work</a>
          <a href='/#journey'>Journey</a>
          <a href='/#contact'>Contact</a>
        </nav>
      </div>
    </header>
  );
}
