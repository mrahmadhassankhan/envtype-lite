type Spec = { type?: 'string' | 'number' | 'int' | 'boolean' | 'url' | 'json' | 'list'; default?: unknown; optional?: boolean; choices?: unknown[]; min?: number; max?: number; description?: string };
type TypeOf<S> = S extends 'number' | 'int' | { type: 'number' | 'int' } ? number : S extends 'boolean' | { type: 'boolean' } ? boolean : S extends 'list' | { type: 'list' } ? string[] : S extends 'json' | { type: 'json' } ? any : string;
export function env<S extends Record<string, Spec | NonNullable<Spec['type']>>>(schema: S, source?: Record<string, string | undefined>): { [K in keyof S]: TypeOf<S[K]> };
export default env;
