import haysLogo from "../assets/logo-whitepng.png";
import styles from "./modules/Navbar.module.css";  

const Navbar = () => {
  return (
    <div className={styles["nav-wrapper"]}>
    <div className={styles.navbar}>
      <Logo />
      <NavLinks />
      <AuthContainer />
    </div>
    </div>
  );
};

export default Navbar;

const Logo = () => {
  return (
    <div className={styles.logo}>
      <img src={haysLogo} alt="HRIS Logo" />
      <h2>SugboWorks</h2>
    </div>
  ); 
};

const NavLinks = () => {
  return (
    <div className={styles.navLinks}>
      <ul>
        <li><a href="">Home</a></li>
        <li><a href="">About Us</a></li>
        <li><a href="">Features</a></li>
      </ul>
    </div>
  );
};

const AuthContainer = () => {
  return (
    <div className={styles.authContainer}>
      <AuthButton label="Sign Up" /> 
      <AuthButton label="Log In" /> 
    </div>
  );
};

const AuthButton = ({ label }) => {
  return (
    <button type="button" className={styles.authButton}>
      {label}
    </button>
  );
};
