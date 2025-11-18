import ms = require('ms');

export default () => ({
    env: process.env.APP_ENV || 'development',
    http: {
        host: process.env.APP_HOST || 'localhost',
        port: 3001,
    },
    versioning: {
        on: process.env.APP_VERSIONING === 'true' || true,
        prefix: 'v',
    },
    globalPrefix: 'api',
    debug: process.env.APP_DEBUG === 'true' || true,
    debugger: {
        http: {
            maxFiles: 5,
            maxSize: '2M',
        },
        system: {
            maxFiles: ms('7d'),
            maxSize: '2m',
        },
    },
});
