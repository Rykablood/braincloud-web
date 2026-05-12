import { QueryClientProvider } from "@tanstack/react-query";
import { createQueryClient } from "./hooks/useAuthQuery";
import Navigation from "./navigation/Navigation";
const queryClient = createQueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Navigation />
        {/* <ReactQueryDevtools initialIsOpen={false} /> */}
      </QueryClientProvider>
    </>
  );
}

export default App;
