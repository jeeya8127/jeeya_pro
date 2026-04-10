import { z as useInternetIdentity, p as useNavigate, r as reactExports } from "./index-4BbHn-HT.js";
function useAuthGuard() {
  const { identity, loginStatus } = useInternetIdentity();
  const navigate = useNavigate();
  const isAuthenticated = !!identity;
  const isLoading = loginStatus === "logging-in";
  reactExports.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({ to: "/login" });
    }
  }, [isAuthenticated, isLoading, navigate]);
  return { isAuthenticated, isLoading };
}
export {
  useAuthGuard as u
};
