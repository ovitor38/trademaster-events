import { PostgreSqlContainer } from '@testcontainers/postgresql';
import { DotenvConfig } from '../../src/utils/dotenv.config';

module.exports = async () => {
  const container = await new PostgreSqlContainer()
    .withUsername(`postgres`)
    .withPassword(`postgres`)
    .withDatabase(`inventory-management-api-test`)
    .withExposedPorts(5432)
    .start();

  DotenvConfig.setEnvVariable('POSTGRES_DB_TEST_HOST', container.getHost());
  DotenvConfig.setEnvVariable(
    'POSTGRES_DB_TEST_PORT',
    container.getMappedPort(5432).toString(),
  );
  DotenvConfig.setEnvVariable(
    'POSTGRES_DB_TEST_URL',
    container.getConnectionUri(),
  );

  global.__POSTGRESQL_CONTAINER__ = container;
};
