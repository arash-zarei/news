import Footer from "./Footer/Footer";
import Header from "./Header/Header";
import styles from "./Layout.module.css";

function Layout({ children }) {
  return (
    <>
      <Header />
      <main className={styles["main-content"]}>{children}</main>
      <Footer />
    </>
  );
}

export default Layout;
