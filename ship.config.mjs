export default {
  installCommand: () => 'pnpm i --prefer-offline --no-audit',
  beforePublish: () => 'pnpm run prepublishOnly',
};
