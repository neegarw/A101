import HeaderTop from './HeaderTop'
import HeaderBottom from './HeaderBottom'
import CategoryForDesktop from './Categories/CategoryForDesktop'
import NavBar from './NavBar'

function Header() {
  return (
    <div>
        <HeaderTop />
        <HeaderBottom />
        <CategoryForDesktop />
        <NavBar />
    </div>
  )
}

export default Header