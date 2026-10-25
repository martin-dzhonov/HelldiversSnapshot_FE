import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Layout";
import GalleryPage from "./pages/GalleryPage";
import PatchesPage from "./pages/PatchesPage";
import StrategemsPage from "./pages/StrategemsPage";
import StrategemDetailsPage from "./pages/StrategemDetailsPage";
import AboutPage from "./pages/AboutPage";
import WeaponsPage from "./pages/WeaponsPage";
import WeaponDetailsPage from "./pages/WeaponDetailsPage";
import GamesPage from "./pages/GamesPage";
import ArmorsPage from "./pages/ArmorsPage";
import HomePage from "./pages/HomePage";
import { useMobile } from './hooks/useMobile';

function App() {
    const { isMobile } = useMobile();
    document.title = "Helldive.Live";

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Navigate to={isMobile ? "/strategem" : "/home"} />}
                />

                {!isMobile && (
                    <Route
                        path="/home"
                        element={
                            <Layout>
                                <HomePage />
                            </Layout>
                        }
                    />
                )}
                <Route
                    path="/strategem"
                    element={
                        <Layout>
                            <StrategemsPage />
                        </Layout>
                    }
                />
                <Route
                    path="/weapons"
                    element={
                        <Layout>
                            <WeaponsPage />
                        </Layout>
                    }
                />
                <Route
                    path="/armors"
                    element={
                        <Layout>
                            <ArmorsPage />
                        </Layout>
                    }
                />
                <Route
                    path="gallery"
                    element={
                        <Layout>
                            <GalleryPage />
                        </Layout>
                    }
                ></Route>
                <Route
                    path="patches"
                    element={
                        <Layout>
                            <PatchesPage />
                        </Layout>
                    }
                ></Route>
                <Route
                    path="/strategem/:id"
                    element={
                        <Layout>
                            <StrategemDetailsPage />
                        </Layout>
                    }
                />

                <Route
                    path="/weapons/:id"
                    element={
                        <Layout>
                            <WeaponDetailsPage />
                        </Layout>
                    }
                />

                <Route
                    path="/games"
                    element={
                        <Layout>
                            <GamesPage />
                        </Layout>
                    }
                />
                <Route
                    path="/about"
                    element={
                        <Layout>
                            <AboutPage />
                        </Layout>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;