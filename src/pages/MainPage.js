import BannerSection from "../components/main/BannerSection"
import ProductSection from "../components/main/ProductSection"
import CategorySection from "../components/main/CategorySection"
import BlogSection from "../components/main/BlogSection"


const MainPage = () => {
  return (
    <div className="main-page">
      <BannerSection />
      <CategorySection />
      <ProductSection />
      <BlogSection />
    </div>
  )
}

export default MainPage