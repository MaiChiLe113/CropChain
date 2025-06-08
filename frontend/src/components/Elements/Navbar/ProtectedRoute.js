/**
 * - Author: Nguyen Thanh Tai
 * - Student ID: 104808635
 * - File: ProtectedRoute.js
 * - description: redirect page to itself if not log in
 */
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function ProtectedRoute({ user, redirectTo = "/login" }) {
  const location = useLocation();

  if (!user) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />;
  }
  return <Outlet />;
}