module.exports = async () => {
  if (global.__POSTGRESQL_CONTAINER__) {
    await global.__POSTGRESQL_CONTAINER__.stop();
  }
};
