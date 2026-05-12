import ProtectedRoute from "@/components/ProtectedRoute";
import AuthLayout from "@/layouts/AuthLayout";
import {
  Auth,
  CreateLecture,
  CreatePost,
  Lecture,
  Lectures,
  Main,
  NotFound,
  Post,
  Profile,
  User,
  Users,
} from "@/pages";
import { BrowserRouter, Route, Routes } from "react-router";

export default function Navigation() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Публичные маршруты */}
        <Route path="/auth" element={<Auth />} />

        {/* Защищенные маршруты через двойной барьер: AuthLayout + ProtectedRoute */}
        <Route element={<AuthLayout />}>
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Main />} />
            <Route path="/profile" element={<Profile />} />

            <Route path="/create-post" element={<CreatePost />} />
            <Route path="/create-lecture" element={<CreateLecture />} />

            <Route path="/post/:id" element={<Post />} />
            <Route path="/lecture/:id" element={<Lecture />} />

            <Route path="/main" element={<Main />} />
            <Route path="/lectures" element={<Lectures />} />
            <Route path="/users" element={<Users />} />
            <Route path="/user/:id" element={<User />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
