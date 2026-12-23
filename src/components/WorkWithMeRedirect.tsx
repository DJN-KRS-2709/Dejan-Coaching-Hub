import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Plain <Navigate> drops the hash. Legacy /work-with-me#... links map to the new routes.
const HASH_TARGETS: Record<string, string> = {
  "#diagnostic": "/#diagnostic",
  "#builder-program": "/#program",
  "#workshops": "/#program",
  "#advisory": "/#advisory",
  "#coaching": "/individuals",
  "#keynotes": "/speaking",
};

const WorkWithMeRedirect = () => {
  const { hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const target = (hash && HASH_TARGETS[hash]) || "/";
    const [pathname, fragment] = target.split("#");
    navigate({ pathname, hash: fragment ? `#${fragment}` : "" }, { replace: true });
  }, [hash, navigate]);

  return null;
};

export default WorkWithMeRedirect;