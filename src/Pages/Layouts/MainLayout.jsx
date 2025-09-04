import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from "../../components/Sidebar";
import Footer from '../../components/Footer';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex flex-col flex-1 w-full sm:ml-64">
        <main className="flex-1 mt-4 pb-20 w-full">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
