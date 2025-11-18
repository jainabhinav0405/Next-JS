export default () => ({
    host: process.env.HOST || 'localhost',
    port: (process.env.PORT || 6379) as number,
    password: process.env.PASSWORD || 'Apoorv@10aaa',
    username: process.env.USERNAME || 'apoorv',
});
