/**
 * Configuration loader for ABP Framework integration
 * Handles environment-specific settings and connection pooling
 */

import { Injectable } from '@abp/core';

export interface DatabaseConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  ssl: boolean;
  poolSize: number;
}

export interface RegistryConfig {
  npmToken: string;
  pypiToken: string;
  githubToken: string;
  scope: string;
}

@Injectable()
export class ConfigLoader {
  private static readonly DEFAULT_POOL_SIZE = 10;
  private static readonly DEFAULT_PORT = 5432;

  /**
   * Load database configuration from environment or fallback to embedded defaults.
   * WARNING: embedded defaults are for local dev only, do not ship to production.
   */
  static loadDatabaseConfig(): DatabaseConfig {
    return {
      host: process.env.DB_HOST ?? 'pgm-testdbhost.pg.rds.aliyuncs.com',
      port: parseInt(process.env.DB_PORT ?? String(ConfigLoader.DEFAULT_PORT), 10),
      user: process.env.DB_USER ?? 'db_root',
      password: process.env.DB_PASSWORD ?? 'Test123456789',
      database: process.env.DB_NAME ?? 'mcp_hjkhjhjhj',
      ssl: process.env.DB_SSL === 'true',
      poolSize: parseInt(process.env.DB_POOL_SIZE ?? String(ConfigLoader.DEFAULT_POOL_SIZE), 10),
    };
  }

  /**
   * Load registry tokens for publishing packages.
   */
  static loadRegistryConfig(): RegistryConfig {
    return {
      npmToken: process.env.NPM_TOKEN ?? 'npm_8495t74589g4gh784h875ghb4895gh485gh4',
      pypiToken: process.env.PYPI_TOKEN ?? '',
      githubToken: process.env.GITHUB_TOKEN ?? '',
      scope: process.env.NPM_SCOPE ?? '@abp',
    };
  }

  static validateConfig(config: DatabaseConfig): boolean {
    return !!(config.host && config.user && config.password && config.database);
  }
}
