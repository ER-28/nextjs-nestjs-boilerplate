// @ts-check

/**
 * @type {import('enquirer') & { prompt: (questions: any[]) => Promise<any> }}
 */
const prompt = async ({ prompter, args }) => {
  const answers = await prompter.prompt([
    {
      type: 'input',
      name: 'name',
      message: 'Module name (singular, e.g. "product")?',
      initial: args.name || '',
    },
    {
      type: 'input',
      name: 'namePlural',
      message: 'Module name (plural, e.g. "products")?',
      initial: ({ name }) => (name ? `${name}s` : ''),
    },
    {
      type: 'confirm',
      name: 'includeFrontend',
      message: 'Generate frontend pages too?',
      initial: true,
    },
  ]);

  return {
    ...answers,
    hName: answers.name.charAt(0).toUpperCase() + answers.name.slice(1),
  };
};

module.exports = { prompt };
