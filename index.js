// import json server
const jsonServer = require('json-server');

// create server for running json file
const server = jsonServer.create();

// set up route/path for json file
const router = jsonServer.router('db.json');

// create middleware to convert js object to json format
const middleware = jsonServer.defaults();

// create server port number
const PORT = 3000;

// use middleware, router and port in server
server.use(middleware);
server.use(router);

// run server at given port
server.listen(PORT, () => {
    console.log("Server Started!");    
});