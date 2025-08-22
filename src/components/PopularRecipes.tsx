import RecipeCard from "./RecipeCard";

const PopularRecipes = () => {
    return (
        <div className="gap-4 px-4">
            <h1 className="text-2xl font-semibold">Popular Recipes</h1>
            <div className="flex gap-4">
                {/* Kolon 1 */}
                <div className="flex flex-1 flex-col">
                    <RecipeCard />
                </div>

                {/* Kolon 2 */}
                <div className="flex flex-1 flex-col">
                    <RecipeCard />
                </div>
            </div>
        </div>
    );
};

export default PopularRecipes;