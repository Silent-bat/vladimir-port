import { createRequire } from 'module';

const require = createRequire(import.meta.url);
export default [
    {
        ignores: [
            '.next/**',
            'node_modules/**',
            'out/**',
            '.vercel/**',
        ]
    }
];
