declare module 'convex/schema' {
  // Minimal declarations to let TypeScript compile code that imports
  // defineSchema and defineTable from 'convex/schema'. These are
  // intentionally permissive — adjust with stronger types if needed.

  export function defineSchema<T = any>(schema: T): T;

  export function defineTable<T = any>(name: string, definition: T): T;

  export { };
}
