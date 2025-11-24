const { Sequelize, DataTypes } = require("sequelize");

// Conexión con MySQL usando usuario sin contraseña
const sequelize = new Sequelize('salon_belleza_db', 'api_user', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

// Definición del modelo Cliente
const Cliente = sequelize.define("Cliente", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    preferences: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    loyaltyPoints: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    }
}, {
    tableName: 'clientes'
});

// Definición del modelo Servicio
const Servicio = sequelize.define("Servicio", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
    },
    duration: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    discount: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0,
    }
}, {
    tableName: 'servicios'
});

// Definición del modelo Personal
const Personal = sequelize.define("Personal", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    specialty: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    schedule: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    commission: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 0,
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'personal'
});

// Definición del modelo Cita
const Cita = sequelize.define("Cita", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    clientName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    clientPhone: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    serviceName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    date: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    time: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    staffName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: 'Pendiente',
    }
}, {
    tableName: 'citas'
});

// Definición del modelo Inventario
const Inventario = sequelize.define("Inventario", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    minQuantity: {
        type: DataTypes.INTEGER,
        defaultValue: 5,
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0,
    },
    supplier: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
}, {
    tableName: 'inventario'
});

module.exports = {
    sequelize,
    Cliente,
    Servicio,
    Personal,
    Cita,
    Inventario
};
