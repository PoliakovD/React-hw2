import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";

function App() {
    return (
        <div className="container-fluid- d-flex flex-column min-vh-100">
            <Header />
            <Main />
            <Footer />
        </div>
    );
}

export default App;
