import { NavLink } from "react-router-dom"
import s from "./Navigation.module.css"

const Navigation = () => {
  return (
    <nav className={s.container}>
      <div className={s.linksWrapper}>
        <NavLink
          className={({ isActive }) =>
            isActive ? `${s.link} ${s.active}` : s.link
          }
          to="/generate"
        >
          Генерировать QR код
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? `${s.link} ${s.active}` : s.link
          }
          to="/generateHistory"
        >
          История генерирования
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            isActive ? `${s.link} ${s.active}` : s.link
          }
          to="/scan"
        >
          Сканировать QR код
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? `${s.link} ${s.active}` : s.link
          }
          to="/scanHistory"
        >
          История сканирования
        </NavLink>
      </div>
    </nav>
  )
}

export default Navigation
