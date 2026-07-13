import { games } from "../../../data/games.js";
import Card from "./Card";

const Catalog = () => {
    return (
        <div className="row row-cols-1 row-cols-md-2 g-4">
            {games.map((game) => (
                <Card title={game.title} text={game.text} />
            ))}
        </div>
    );
};

export default Catalog;
