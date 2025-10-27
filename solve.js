const User = require('./models/users');

const resolvers = {
  Query: {
    users: async () => {
      const users = await User.find();
      console.log("Usuarios encontrados:", users);
      return users;
    },
  },

  Mutation: {
    createUser: async (_, { name, email }) => {
      try {
        console.log("Datos recibidos:", { name, email });

        const newUser = new User({ name, email });
        const savedUser = await newUser.save();
        return savedUser;
      } catch (err) {
        console.error("Error creando usuario:", err);
        return null;
      }
    },
    updateUser: async (_, { id, name, email }) => {
        try {
            const updateUser = await User.findByIdAndUpdate(
                id,
                { $set: { name, email } },
                { new: true }
            );
            return updateUser;
        }catch (err) {
            console.error("Error actualizando usuario:", err);
            return null;
        }
    },
    deleteUser: async (_, { id }) => {
        try {
            const deletedUser = await User.findByIdAndDelete(id);
            return deletedUser;
        } catch (err) {
            console.error("Error eliminando usuario:", err);
            return null;
        }
    },
  },

  User: {
    id: (parent) => {
      return parent._id ? parent._id.toString() : null;
    },
  },
};

module.exports = resolvers;
