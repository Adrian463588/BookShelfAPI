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

  // Handle 404
  server.ext("onPreResponse", (request, h) => {
    const { response } = request;

    if (response.statusCode === 404) {
      return h
        .response({
          status: "fail",
          message: "Route tidak ditemukan",
        })
        .code(404);
    }

    return h.continue;
  });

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
