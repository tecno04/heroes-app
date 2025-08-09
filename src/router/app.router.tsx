import AdminLayout from "@/admin/layout/AdminLayout";
import HomePage from "@/heroes/home/HomePage";
import HeroesLayout from "@/heroes/layout/HeroesLayout";
import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";

const SearchPage = lazy(() => import("@/heroes/search/SearchPage"));
const AdminPage = lazy(() => import("@/admin/pages/AdminPages"));
const HeroPages = lazy(() => import("@/heroes/pages/HeroPages"))

export const AppRouter = createBrowserRouter([
    {
        path: '/',
        element: <HeroesLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'hero/:idSlug',
                element: <HeroPages />
            },
            {
                path: 'search',
                element: <SearchPage />
            },
            {
                path: '*',
                element: <Navigate to={'/'} />
            }
        ]
    },
    {
        path: '/admin',
        element: <AdminLayout />,
        children: [
            {
                index: true,
                element: <AdminPage />
            },

        ]
    },
])