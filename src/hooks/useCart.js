// Re-exported here so components can `import { useCart } from "../hooks/useCart"`
// per the project's existing hooks/ convention. The actual state lives in
// CartContext — see src/context/CartContext.jsx for the provider.
export { useCart } from "../context/CartContext";
