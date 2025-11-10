import Header from '../components/common/Header';
import AssetSummary from '../components/home/AssetSummary';
import Favorites from '../components/home/Favorites';
import DailyRecommendation from '../components/home/DailyRecommendation';
import SearchBar from '../components/home/SearchBar';
import Holdings from '../components/home/Holdings';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pt-[76px] pb-8 px-5 max-w-2xl mx-auto space-y-6">
        <AssetSummary />
        <Favorites />
        <DailyRecommendation />
        <SearchBar />
        <Holdings />
      </main>
    </div>
  );
};

export default HomePage;
