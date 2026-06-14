import http from "node:http";
import { server as wisp } from "@mercuryworkshop/wisp-js";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("wisp running");
});

server.on("upgrade", (req, socket, head) => {
  wisp.routeRequest(req, socket, head);
});

const port = process.env.PORT || 5001;

server.listen(port, "0.0.0.0", () => {
  console.log("wisp listening on", port);
});
