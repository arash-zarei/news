import { useEffect, useMemo, useState } from "react";
// Hero Section
import HeroSection from "../../components/Home/HeroSection/HeroSection";
import HeroSectionSkeleton from "../../components/Home/HeroSection/HeroSectionSkeleton/HeroSectionSkeleton";
// Latest News
import LatestNews from "../../components/Home/LatestNews/LatestNews";
import LatestNewsSkeleton from "../../components/Home/LatestNews/LatestNewsSkeleton/LatestNewsSkeleton";
// Explore by Source
import ExploreBySource from "../../components/Home/ExploreBySource/ExploreBySource";
import ExploreBySourceSkeleton from "../../components/Home/ExploreBySource/ExploreBySourceSkeleton/ExploreBySourceSkeleton";
// Featured Blogs
import FeaturedBlogs from "../../components/Home/FeaturedBlogs/FeaturedBlogs";
import FeaturedBlogsSkeleton from "../../components/Home/FeaturedBlogs/FeaturedBlogsSkeleton/FeaturedBlogsSkeleton";
// Latest Reports
import LatestReports from "../../components/Home/LatestReports/LatestReports";
import LatestReportsSkeleton from "../../components/Home/LatestReports/LatestReportsSkeleton/LatestReportsSkeleton";
// Mission Spotlight
import MissionSpotlight from "../../components/Home/MissionSpotlight/MissionSpotlight";
import MissionSpotlightSkeleton from "../../components/Home/MissionSpotlight/MissionSpotlightSkeleton/MissionSpotlightSkeleton";
// Shared Components
import Error from "../../components/shared/Error/Error";
// API
import { getArticles, getBlogs, getReports } from "../../services/newsApi";
import DiscoverMore from "../../components/Home/DiscoverMore/DiscoverMore";
import Newsletter from "../../components/Home/Newsletter/Newsletter";

function HomePage() {
  // Featured News State
  const [featured, setFeatured] = useState({
    data: [],
    isLoading: true,
    error: "",
  });

  // Latest News State
  const [latest, setLatest] = useState({
    data: [],
    isLoading: true,
    error: "",
  });

  // Featured Blogs State
  const [blogs, setBlogs] = useState({
    data: [],
    isLoading: true,
    error: "",
  });

  // Latest Reports State
  const [reports, setReports] = useState({
    data: [],
    isLoading: true,
    error: "",
  });

  // Extract News Sources
  const sources = useMemo(() => {
    const sourceMap = new Map();

    latest.data.forEach((article) => {
      if (!article.news_site) return;

      if (!sourceMap.has(article.news_site)) {
        sourceMap.set(article.news_site, {
          name: article.news_site,
          count: 1,
        });
      } else {
        sourceMap.get(article.news_site).count += 1;
      }
    });

    return Array.from(sourceMap.values());
  }, [latest.data]);

  // Extract Mission Related Articles
  const missions = useMemo(() => {
    return latest.data.filter(
      (article) => article.launches?.length > 0 || article.events?.length > 0,
    );
  }, [latest.data]);

  // Fetch Featured News
  useEffect(() => {
    const fetchFeaturedNews = async () => {
      try {
        const res = await getArticles({
          is_featured: true,
          limit: 5,
          ordering: "-published_at",
        });

        setFeatured({
          data: res.data.results || [],
          isLoading: false,
          error: "",
        });
      } catch (error) {
        setFeatured({
          data: [],
          isLoading: false,
          error: error.message || "Failed to load featured news.",
        });
      }
    };

    fetchFeaturedNews();
  }, []);

  // Fetch Latest News
  useEffect(() => {
    const fetchLatestNews = async () => {
      try {
        const res = await getArticles({
          limit: 20,
          ordering: "-published_at",
        });

        setLatest({
          data: res.data.results || [],
          isLoading: false,
          error: "",
        });
      } catch (error) {
        setLatest({
          data: [],
          isLoading: false,
          error: error.message || "Failed to load latest news.",
        });
      }
    };

    fetchLatestNews();
  }, []);

  // Fetch Featured Blogs
  useEffect(() => {
    const fetchFeaturedBlogs = async () => {
      try {
        const res = await getBlogs({
          limit: 3,
          ordering: "-published_at",
        });

        setBlogs({
          data: res.data.results || [],
          isLoading: false,
          error: "",
        });
      } catch (error) {
        setBlogs({
          data: [],
          isLoading: false,
          error: error.message || "Failed to load featured blogs.",
        });
      }
    };

    fetchFeaturedBlogs();
  }, []);

  // Fetch Latest Reports
  useEffect(() => {
    const fetchLatestReports = async () => {
      try {
        const res = await getReports({
          limit: 3,
          ordering: "-published_at",
        });

        setReports({
          data: res.data.results || [],
          isLoading: false,
          error: "",
        });
      } catch (error) {
        setReports({
          data: [],
          isLoading: false,
          error: error.message || "Failed to load latest reports.",
        });
      }
    };

    fetchLatestReports();
  }, []);

  return (
    <>
      {/* Featured News */}
      {featured.isLoading ? (
        <HeroSectionSkeleton />
      ) : featured.error ? (
        <Error message={featured.error} />
      ) : featured.data.length > 0 ? (
        <HeroSection data={featured.data[0]} />
      ) : null}

      {/* Latest News */}
      {latest.isLoading ? (
        <LatestNewsSkeleton />
      ) : latest.error ? (
        <Error message={latest.error} />
      ) : latest.data.length > 0 ? (
        <LatestNews data={latest.data.slice(0, 8)} />
      ) : null}

      {/* Explore by Source */}
      {latest.isLoading ? (
        <ExploreBySourceSkeleton />
      ) : latest.error ? null : sources.length > 0 ? (
        <ExploreBySource sources={sources} />
      ) : null}

      {/* Featured Blogs */}
      {blogs.isLoading ? (
        <FeaturedBlogsSkeleton />
      ) : blogs.error ? (
        <Error message={blogs.error} />
      ) : blogs.data.length > 0 ? (
        <FeaturedBlogs data={blogs.data.slice(0, 3)} />
      ) : null}

      {/* Latest Reports */}
      {reports.isLoading ? (
        <LatestReportsSkeleton />
      ) : reports.error ? (
        <Error message={reports.error} />
      ) : reports.data.length > 0 ? (
        <LatestReports data={reports.data.slice(0, 3)} />
      ) : null}

      {/* Mission Spotlight */}
      {latest.isLoading ? (
        <MissionSpotlightSkeleton />
      ) : latest.error ? null : missions.length > 0 ? (
        <MissionSpotlight data={missions.slice(0, 3)} />
      ) : null}

      {/* Discover More */}
      <DiscoverMore />

      {/* News Letter */}
      <Newsletter />
    </>
  );
}

export default HomePage;
