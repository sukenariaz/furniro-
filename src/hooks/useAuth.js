// Re-exported here so components can `import { useAuth } from "../hooks/useAuth"`
// per the project's existing hooks/ convention. The actual state lives in
// AuthContext — see src/context/AuthContext.jsx for the provider.
export { useAuth } from "../context/AuthContext";
