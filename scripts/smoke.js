const { createServer } = require("node:http");
const assert = require("node:assert/strict");
const app = require("../src/app");

async function runSmokeTest() {
  const server = createServer(app);

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  const { port } = server.address();
  const url = `http://127.0.0.1:${port}`;

  try {
    const healthResposta = await fetch(`${url}/health`);
    assert.equal(healthResposta.status, 200, "GET /health deve retornar HTTP 200");
    const healthBody = await healthResposta.json();
    assert.equal(healthBody.status, "ok", "GET /health deve retornar status ok");

    const featuresResposta = await fetch(`${url}/api/features`);
    assert.equal(featuresResposta.status, 200, "GET /api/features deve retornar HTTP 200");

    console.log("Smoke test passou com sucesso.");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

runSmokeTest().catch((error) => {
  console.error("Falha no smoke test:", error);
  process.exitCode = 1;
});
