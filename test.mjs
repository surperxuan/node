//service
import http from "http";

const server = http.createServer((req, res) => {
  // response请求  request响应
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html");
  res.end(`<h1>Hello, World!</h1>
    <p>req: ${req.url}</p>
    <p>reqMethod: ${req.method}</p>
    <p>query: ${req.url.split("?")[1]}</p>`);
});
server.listen(4275, () => {
  console.log("Server running at http://127.0.0.1:4275/");
});
