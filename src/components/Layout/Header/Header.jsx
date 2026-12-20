import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { trendingTopics } from "../../../constants/constants";
import styles from "./Header.module.css";
import TopBar from "./TopBar/TopBar";
import Brand from "./Brand/Brand";
import DesktopNavigation from "./DesktopNavigation/DesktopNavigation";
import HeaderActions from "./HeaderActions/HeaderActions";
import TrendingBar from "./TrendingBar/TrendingBar";
import Search from "./Search/Search";
import MobileNavigation from "./MobileNavigation/MobileNavigation";

function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigate = useNavigate();

  const toggleSearch = () => {
    setIsSearchOpen((prev) => !prev);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
    setIsSearchOpen(false);
  };

  const closePanels = () => {
    setIsSearchOpen(false);
    setIsMenuOpen(false);
  };

  const topicHandler = (topic) => {
    navigate(`/search?q=${encodeURIComponent(topic)}`);
    closePanels();
  };

  return (
    <header className={styles["header"]}>
      <TopBar />
      <div className={styles["main-header"]}>
        <div className={styles["container"]}>
          <div className={styles["header-content"]}>
            <Brand onClick={closePanels} />
            <DesktopNavigation onNavigate={closePanels} />
            <HeaderActions
              isSearchOpen={isSearchOpen}
              isMenuOpen={isMenuOpen}
              onToggleSearch={toggleSearch}
              onToggleMenu={toggleMenu}
            />
          </div>
        </div>
      </div>
      <TrendingBar topics={trendingTopics} onTopicClick={topicHandler} />

      {isSearchOpen && <Search onClose={closePanels} />}

      <MobileNavigation
        isOpen={isMenuOpen}
        topics={trendingTopics}
        onClose={closePanels}
        onTopicClick={topicHandler}
      />
    </header>
  );
}

export default Header;
