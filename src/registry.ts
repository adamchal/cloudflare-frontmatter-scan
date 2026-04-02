// A .ts file that default-imports .astro components.
// This is the same pattern used by @storyblok/astro's virtual module
// (virtual:import-storyblok-components) to register components.
//
// During esbuild dep scanning, these .astro imports land in the "html"
// namespace. The astro-frontmatter-scan plugin intercepts the load
// (it has no namespace filter) and returns only frontmatter — which has
// no `export default` — breaking the import.
import Inner from "./components/Inner.astro";
import Outer from "./components/Outer.astro";

export const components = { Inner, Outer };
