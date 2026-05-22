import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()

  const links = [
    { path: '/', label: 'Workshop' },
    { path: '/inventory', label: 'Inventory' },
    { path: '/orders', label: 'Orders' },
    { path: '/members', label: 'Members' },
  ]

  return (
    <nav className="bg-green-900 text-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-orange-400 font-bold text-xl">Jua Kali ERP</h1>
      <ul className="flex gap-6">
        {links.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`text-sm font-medium hover:text-orange-400 transition duration-200 ${
                location.pathname === link.path ? 'text-orange-400 underline' : 'text-white'
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar