import {Link, withRouter} from 'react-router-dom'

import {IoMdHome} from 'react-icons/io'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'
import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <>
      <nav className="nav-container-mobile-view">
        <Link to="/">
          <li>
            <img
              alt="website logo"
              className="nav-logo"
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            />
          </li>
        </Link>

        <ul className="nav-icons-container">
          <Link to="/">
            <li>
              <IoMdHome className="home-icon" />
            </li>
          </Link>
          <Link to="/jobs">
            <li>
              <BsBriefcaseFill className="case-icon" />
            </li>
          </Link>
          <li>
            <FiLogOut className="logout-icon" onClick={onClickLogout} />
          </li>
        </ul>
      </nav>
      <nav className="nav-container-desktop-view">
        <Link to="/">
          <li>
            <img
              alt="website-logo"
              className="nav-logo"
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            />
          </li>
        </Link>

        <ul className="nav-icons-container">
          <Link to="/">
            <li>Home</li>
          </Link>
          <Link to="/jobs">
            <li>Jobs</li>
          </Link>
        </ul>
        <li>
          <button
            type="button"
            className="logout-button"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </li>
      </nav>
    </>
  )
}

export default withRouter(Header)
