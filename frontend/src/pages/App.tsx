import LoginPage from './LoginPage';
import RegistrationPage from './RegistrationPage';
import StorePage from './StorePage';
import LibraryPage from './LibraryPage';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import GamePage from './GamePage';
import ProfilePage from './ProfilePage';
import PrivateRoute from "../components/PrivateRoute";
import { useEffect } from "react";
import { fetchUser } from "../components/auth";

export default function App() {
    useEffect(() => {
        fetchUser();
    }, []);


    return <>
        <Router>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<LoginPage  />} />
                <Route path="/register" element={<RegistrationPage />} />
                <Route path="/library" element={<LibraryPage />} />
                <Route path="/store" element={
                    <PrivateRoute>
                        <StorePage />
                    </PrivateRoute>
                  }
                />
                <Route path="/game/:id" element={<GamePage />} />
                <Route path="/profile" element={<ProfilePage />} />
            </Routes>
        </Router>
    </>
}