const Navigation = () => {
  return (
    <nav className="container">
      <div className="logo">
        <img src="image/logo.png" alt="logo" height={50} width={70} />
      </div>
      <ul>
        <li href="#">Menu</li>
        <li href="#">Location</li>
        <li href="#">About</li>
        <li href="#">Contact</li>
      </ul>
      <button>Login</button>
    </nav>
  );
};
export default Navigation;
