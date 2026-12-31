import { Navigate, useLocation } from "react-router-dom";

/** Forwards an old URL, keeping its #anchor when the target has none. */
const LegacyRedirect = ({ to }: { to: string }) => {
  const { hash } = useLocation();
  return <Navigate to={to.includes("#") ? to : `${to}${hash}`} replace />;
};

export default LegacyRedirect;
