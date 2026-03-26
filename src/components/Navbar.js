export default function Navbar() {
  return (
    <nav className="nav">
      <a href="/" className="site__title">
        Firebase Course
      </a>
      <ul>
        <li class="nav__ul">
          <li>
            <a href="/register">Register</a>
          </li>
          <li>
            <a href="/login">Login</a>
          </li>
          <li>
            <a href="/logout">Logout</a>
          </li>
        </li>
      </ul>
    </nav>
  );
}
