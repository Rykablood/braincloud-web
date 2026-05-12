import { useAuthStore } from "@/store/auth.store";
import { Box, Container } from "@chakra-ui/react";
import { Navigate, Outlet, useLocation } from "react-router";
import Header from "./Header";

export default function ProtectedRoute() {
  const { accessToken } = useAuthStore();
  const location = useLocation();

  const isTokenExpired = (token: string) => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  };

  if (!accessToken || isTokenExpired(accessToken)) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      {/* Шапка: фиксированная сверху, не на всю ширину */}
      <Header />

      {/* Контент страниц: по центру, с отступом от шапки */}
      <Container
        as="main"
        flex={1}
        py={6}
        px={{ base: 4, md: 6 }}
        maxW="1200px"
        mx="auto"
        w="full"
        animation={"fade-in 500ms ease-out"}
      >
        <Outlet />
      </Container>
    </Box>
  );
}
