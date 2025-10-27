const { ApolloServer } = require('apollo-server');
const mongoose = require('mongoose');
const typeDefs = require('./schema');
const resolvers = require('./solve');

const startServer = async () => {
  const server = new ApolloServer({ typeDefs, resolvers });

  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/graphqlapp');
    console.log("Conectado a MongoDB");
    console.log("Estado de conexión:", mongoose.connection.readyState);
  } catch (err) {
    console.error("Error conectando a MongoDB:", err);
  }

  server.listen({ port: 4000 }).then(({ url }) => {
    console.log(`Servidor listo en ${url}`);
  });
};

startServer();
