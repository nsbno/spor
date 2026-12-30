import { Box } from "@vygruppen/spor-react";
import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";

export default function BaseLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/") {
      navigate("/spor", { replace: true });
    }
  }, [location.pathname, navigate]);

  return (
    <Box
      width={[null, "container.sm", "container.md", "container.lg"]}
      marginX="auto"
      maxWidth="100%"
    >
      <Outlet />
    </Box>
  );
}
