import { Link, VStack } from "@chakra-ui/react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function NotFound() {
  return (
    <VStack justifyContent={"center"} alignItems={"center"} h={"100vh"}>
      <Link
        href="/"
        mt={"100px"}
        fontSize={"40px"}
        fontWeight={"bold"}
        color={"cyan.500"}
      >
        на главную
      </Link>
      <DotLottieReact src="/404_page.lottie" loop autoplay />
    </VStack>
  );
}
