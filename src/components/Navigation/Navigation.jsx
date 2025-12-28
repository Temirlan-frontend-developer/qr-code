import { NavLink } from "react-router-dom"
import s from "./Navigation.module.css"

const Navigation = () => {
  return (
    <nav className={s.container}>
      <h1 className={s.title}>QR CODE</h1>

      <div className={s.linksWrapper}>
        <div className={s.column}>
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
        </div>

        <div className={s.column}>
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
      </div>
    </nav>
  )
}

export default Navigation
