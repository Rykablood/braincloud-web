import { Box, Button, Container, HStack, Text } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import { PiMoon, PiSun } from "react-icons/pi";
import { Link, useLocation } from "react-router";
import { useColorModeValue } from "./ui/color-mode";

export default function Header() {
  const { setTheme, theme } = useTheme();
  const location = useLocation();

  const headerBg = useColorModeValue(
    "linear-gradient(135deg, #FFF9E6 0%, #FFE8A8 100%)",
    "linear-gradient(135deg, #2D2A26 0%, #4A3728 100%)",
  );

  const navHoverBg = useColorModeValue("orange.100", "orange.900");
  const navActiveColor = useColorModeValue("orange.600", "orange.300");
  const navTextColor = useColorModeValue("gray.700", "gray.200");
  const shadow = useColorModeValue(
    "0 4px 20px rgba(255, 165, 0, 0.15)",
    "0 4px 20px rgba(0, 0, 0, 0.4)",
  );

  const navList = [
    { name: "Главная", to: "/main" },
    { name: "Профиль", to: "/profile" },
    { name: "Лекции", to: "/lectures" },
    { name: "Пользователи", to: "/users" },
  ];

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex={1000}
      py={3}
      px={{ base: 4, md: 6 }}
      background={headerBg}
      boxShadow={shadow}
      borderBottomRadius={{ base: "xl", md: "2xl" }}
      mx={{ base: 2, md: 4, lg: "auto" }}
      maxW={{ base: "100%", md: "95%", lg: "1200px" }}
      transition="all 0.3s ease"
      _hover={{
        boxShadow: useColorModeValue(
          "0 6px 25px rgba(255, 165, 0, 0.25)",
          "0 6px 25px rgba(0, 0, 0, 0.5)",
        ),
      }}
    >
      <Container maxW="1200px" px={0}>
        <HStack justify="space-between" align="center" wrap="wrap" gap={2}>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label="Переключить тему"
            color={navTextColor}
            _hover={{
              bg: navHoverBg,
              transform: "scale(1.05)",
              transition: "all 0.2s ease",
            }}
            _active={{ transform: "scale(0.95)" }}
          >
            {theme === "light" ? <PiMoon size={22} /> : <PiSun size={22} />}
          </Button>

          {/* Навигация */}
          <HStack as="nav" wrap="wrap">
            {navList.map((nav) => {
              const isActive = location.pathname === nav.to;
              return (
                <Link
                  key={nav.to}
                  to={nav.to}
                  style={{ textDecoration: "none" }}
                >
                  <Text
                    px={4}
                    py={2}
                    borderRadius="lg"
                    fontWeight={isActive ? "600" : "500"}
                    color={isActive ? navActiveColor : navTextColor}
                    bg={
                      isActive
                        ? useColorModeValue("orange.50", "orange.900/30")
                        : "transparent"
                    }
                    cursor="pointer"
                    transition="all 0.25s ease"
                    _hover={{
                      color: navActiveColor,
                      bg: navHoverBg,
                      transform: "translateY(-2px)",
                    }}
                    _active={{ transform: "translateY(0)" }}
                    fontSize={{ base: "sm", md: "md" }}
                  >
                    {nav.name}
                  </Text>
                </Link>
              );
            })}
          </HStack>
        </HStack>
      </Container>
    </Box>
  );
}
