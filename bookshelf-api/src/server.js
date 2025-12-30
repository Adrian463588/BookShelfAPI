const Hapi = require("@hapi/hapi");

const routes = require("./routes");

/**
 * Inisialisasi dan jalankan Hapi server
 */
const initServer = async () => {
  const server = Hapi.server({
    port: 9000,
    host: "0.0.0.0",
    routes: {
      cors: {
        origin: ["*"],
      },
    },
  });

  // Register routes
  server.route(routes);

  // Start server
  await server.start();
  console.log(`Server berjalan di ${server.info.uri}`);

  return server;
};

// Jalankan server jika file ini dijalankan langsung
if (require.main === module) {
  initServer().catch((err) => {
    console.error("Error starting server:", err);
    process.exit(1);
  });
}

module.exports = initServer;
