import Header from "./components/Header";
import Footer from "./components/Footer";
import UserList from "./components/UserList";

function App() {
    return (
        <div className="container-fluid- d-flex flex-column min-vh-100">
            <Header />
            <UserList />
            <Footer />
        </div>
    );
}

export default App;
