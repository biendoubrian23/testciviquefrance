import suivreNext from 'eslint-config-next/core-web-vitals';

// eslint-config-next 16 ajoute les règles du React Compiler, que le site n'utilise pas :
// des règles des hooks, on garde les deux d'avant.
const HOOKS_GARDEES = ['react-hooks/rules-of-hooks', 'react-hooks/exhaustive-deps'];

const sansCompilateur = (config) => ({
  ...config,
  ...(config.rules && {
    rules: Object.fromEntries(
      Object.entries(config.rules).filter(([regle]) => !regle.startsWith('react-hooks/') || HOOKS_GARDEES.includes(regle)),
    ),
  }),
});

const config = [
  { ignores: ['admin-dashboard/**', '.open-next/**', '.wrangler/**'] },
  ...suivreNext.map(sansCompilateur),
];

export default config;
