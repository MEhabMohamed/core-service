import { env } from "../config/env";
import type { Knex } from "knex";

const config: Knex.Config = {
    client: "pg",
    connection: {
        host: env.db.host,
        port: env.db.port,
        user: env.db.user,
        password: env.db.password,
        database: env.db.name,
        ssl: env.nodeEnv === "production" ? { rejectUnauthorized: false } : false
    },
    pool: {
        max: env.db.poolMax
    },
    migrations: {
        directory: env.db.migrationDirectory,
        extension: env.db.migrationExtension
    }
}

export default config;