import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import Categories from "./components/Categories";
import PopularRecipes from "./components/PopularRecipes";
import BottomNavigation from "./components/BottomNavigation";

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <SearchBar />
      <Categories />
      <PopularRecipes />
      <BottomNavigation />
    </div>
  );
};

export default App;
