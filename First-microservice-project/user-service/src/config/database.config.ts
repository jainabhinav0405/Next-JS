
export default () => ({
    postgres: {
        dialect: process.env.DB_DIALECT || 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: (process.env.DB_PORT || 5432) as number,
        username: process.env.DB_USERNAME || 'postgres',
        password: process.env.DB_PASSWORD || 'Apoorv@10aaa',
        databaseName: process.env.DB_NAME || 'postgres',
        alterTable: process?.env?.DB_ALTER_TABLE == 'true',
    },
});
