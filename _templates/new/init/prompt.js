// @ts-check

function coerceArgs(args) {
  const coerced = {};
  for (const [key, value] of Object.entries(args)) {
    if (value === 'true') coerced[key] = true;
    else if (value === 'false') coerced[key] = false;
    else if (value === 'null') coerced[key] = null;
    else if (value === 'undefined') coerced[key] = undefined;
    else coerced[key] = value;
  }
  return coerced;
}

module.exports = {
  prompt: async ({ prompter, args }) => {
    const cli = coerceArgs(args);

    const questions = [
      {
        type: 'input',
        name: 'projectName',
        message: 'Project name?',
        initial: args.name || 'my-app',
      },
      {
        type: 'select',
        name: 'auth',
        message: 'Authentication?',
        initial: 'single-tenant',
        choices: [
          { name: 'single-tenant', message: 'Single tenant (JWT)' },
          { name: 'multi-tenant', message: 'Multi-tenant (JWT + organizations)' },
          { name: 'none', message: 'No auth' },
        ],
      },
      {
        type: 'select',
        name: 'fileStorage',
        message: 'File storage backend?',
        initial: 'gridfs',
        choices: [
          { name: 'gridfs', message: 'GridFS (MongoDB)' },
          { name: 'minio', message: 'MinIO (S3-compatible)' },
          { name: 'redis', message: 'Redis' },
          { name: 'none', message: 'No file storage' },
        ],
      },
      {
        type: 'select',
        name: 'cache',
        message: 'Cache / queue?',
        initial: 'none',
        choices: [
          { name: 'none', message: 'None' },
          { name: 'redis', message: 'Redis' },
        ],
      },
      {
        type: 'confirm',
        name: 'includeFrontend',
        message: 'Include frontend?',
        initial: true,
      },
    ];

    const answers = {};
    for (const q of questions) {
      if (cli[q.name] !== undefined && cli[q.name] !== null) {
        answers[q.name] = cli[q.name];
      } else {
        const result = await prompter.prompt([q]);
        Object.assign(answers, result);
      }
    }

    return {
      ...answers,
      hasAuth: answers.auth !== 'none',
      isSingleTenant: answers.auth === 'single-tenant',
      isMultiTenant: answers.auth === 'multi-tenant',
      hasFileStorage: answers.fileStorage !== 'none',
      isGridFS: answers.fileStorage === 'gridfs',
      isMinIO: answers.fileStorage === 'minio',
      isRedisStorage: answers.fileStorage === 'redis',
      hasRedis: answers.cache === 'redis' || answers.fileStorage === 'redis',
    };
  },
};
