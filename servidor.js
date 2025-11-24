// servidor.js
const express = require("express");
const cors = require("cors");
const { sequelize, Cliente, Servicio, Personal, Cita, Inventario } = require("./models");

const app = express();
app.use(cors());
app.use(express.json());

// Sincronizar la BD
sequelize.sync().then(() => {
    console.log("Base de datos y tablas listas");
});

// ============================================
// RUTAS DE CLIENTES
// ============================================

// Obtener todos los clientes
app.get("/clientes", async (req, res) => {
    try {
        const clientes = await Cliente.findAll();
        res.json(clientes);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener clientes", detalle: error.message });
    }
});

// Obtener un cliente por ID
app.get("/clientes/:id", async (req, res) => {
    try {
        const cliente = await Cliente.findByPk(req.params.id);
        if (!cliente) return res.status(404).json({ error: "Cliente no encontrado" });
        res.json(cliente);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener cliente", detalle: error.message });
    }
});

// Agregar cliente
app.get("/agregar-cliente", async (req, res) => {
    const { name, phone, email, preferences, notes, loyaltyPoints } = req.query;
    
    if (!name || !phone) {
        return res.status(400).json({ error: "Faltan parámetros obligatorios (name, phone)" });
    }

    try {
        const nuevo = await Cliente.create({ 
            name, 
            phone, 
            email, 
            preferences, 
            notes, 
            loyaltyPoints: parseInt(loyaltyPoints) || 0 
        });
        res.json({ mensaje: "Cliente agregado", cliente: nuevo });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar cliente", detalle: error.message });
    }
});

// Editar cliente
app.get("/editar-cliente", async (req, res) => {
    const { id, name, phone, email, preferences, notes, loyaltyPoints } = req.query;
    
    if (!id) return res.status(400).json({ error: "Falta id" });

    try {
        const cliente = await Cliente.findByPk(id);
        if (!cliente) return res.status(404).json({ error: "Cliente no encontrado" });

        cliente.name = name || cliente.name;
        cliente.phone = phone || cliente.phone;
        cliente.email = email || cliente.email;
        cliente.preferences = preferences || cliente.preferences;
        cliente.notes = notes || cliente.notes;
        cliente.loyaltyPoints = loyaltyPoints !== undefined ? parseInt(loyaltyPoints) : cliente.loyaltyPoints;
        
        await cliente.save();
        res.json({ mensaje: "Cliente actualizado", cliente: cliente });
    } catch (error) {
        res.status(500).json({ error: "Error al editar cliente", detalle: error.message });
    }
});

// Eliminar cliente
app.get("/eliminar-cliente", async (req, res) => {
    const { id } = req.query;
    if (!id) return res.status(400).json({ error: "Falta id" });

    try {
        const cliente = await Cliente.findByPk(id);
        if (!cliente) return res.status(404).json({ error: "Cliente no encontrado" });

        await cliente.destroy();
        res.json({ mensaje: "Cliente eliminado" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar cliente", detalle: error.message });
    }
});

// ============================================
// RUTAS DE SERVICIOS
// ============================================

// Obtener todos los servicios
app.get("/servicios", async (req, res) => {
    try {
        const servicios = await Servicio.findAll();
        res.json(servicios);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener servicios", detalle: error.message });
    }
});

// Obtener un servicio por ID
app.get("/servicios/:id", async (req, res) => {
    try {
        const servicio = await Servicio.findByPk(req.params.id);
        if (!servicio) return res.status(404).json({ error: "Servicio no encontrado" });
        res.json(servicio);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener servicio", detalle: error.message });
    }
});

// Agregar servicio
app.get("/agregar-servicio", async (req, res) => {
    const { name, description, price, duration, category, discount } = req.query;
    
    if (!name || !price || !category) {
        return res.status(400).json({ error: "Faltan parámetros obligatorios (name, price, category)" });
    }

    try {
        const nuevo = await Servicio.create({ 
            name, 
            description, 
            price: parseFloat(price), 
            duration, 
            category, 
            discount: parseFloat(discount) || 0 
        });
        res.json({ mensaje: "Servicio agregado", servicio: nuevo });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar servicio", detalle: error.message });
    }
});

// Editar servicio
app.get("/editar-servicio", async (req, res) => {
    const { id, name, description, price, duration, category, discount } = req.query;
    
    if (!id) return res.status(400).json({ error: "Falta id" });

    try {
        const servicio = await Servicio.findByPk(id);
        if (!servicio) return res.status(404).json({ error: "Servicio no encontrado" });

        servicio.name = name || servicio.name;
        servicio.description = description || servicio.description;
        servicio.price = price !== undefined ? parseFloat(price) : servicio.price;
        servicio.duration = duration || servicio.duration;
        servicio.category = category || servicio.category;
        servicio.discount = discount !== undefined ? parseFloat(discount) : servicio.discount;
        
        await servicio.save();
        res.json({ mensaje: "Servicio actualizado", servicio: servicio });
    } catch (error) {
        res.status(500).json({ error: "Error al editar servicio", detalle: error.message });
    }
});

// Eliminar servicio
app.get("/eliminar-servicio", async (req, res) => {
    const { id } = req.query;
    if (!id) return res.status(400).json({ error: "Falta id" });

    try {
        const servicio = await Servicio.findByPk(id);
        if (!servicio) return res.status(404).json({ error: "Servicio no encontrado" });

        await servicio.destroy();
        res.json({ mensaje: "Servicio eliminado" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar servicio", detalle: error.message });
    }
});

// ============================================
// RUTAS DE PERSONAL
// ============================================

// Obtener todo el personal
app.get("/personal", async (req, res) => {
    try {
        const personal = await Personal.findAll();
        res.json(personal);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener personal", detalle: error.message });
    }
});

// Obtener un miembro del personal por ID
app.get("/personal/:id", async (req, res) => {
    try {
        const miembro = await Personal.findByPk(req.params.id);
        if (!miembro) return res.status(404).json({ error: "Personal no encontrado" });
        res.json(miembro);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener personal", detalle: error.message });
    }
});

// Agregar personal
app.get("/agregar-personal", async (req, res) => {
    const { name, specialty, phone, email, schedule, commission, notes } = req.query;
    
    if (!name || !specialty) {
        return res.status(400).json({ error: "Faltan parámetros obligatorios (name, specialty)" });
    }

    try {
        const nuevo = await Personal.create({ 
            name, 
            specialty, 
            phone, 
            email, 
            schedule, 
            commission: parseFloat(commission) || 0, 
            notes 
        });
        res.json({ mensaje: "Personal agregado", personal: nuevo });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar personal", detalle: error.message });
    }
});

// Editar personal
app.get("/editar-personal", async (req, res) => {
    const { id, name, specialty, phone, email, schedule, commission, notes } = req.query;
    
    if (!id) return res.status(400).json({ error: "Falta id" });

    try {
        const miembro = await Personal.findByPk(id);
        if (!miembro) return res.status(404).json({ error: "Personal no encontrado" });

        miembro.name = name || miembro.name;
        miembro.specialty = specialty || miembro.specialty;
        miembro.phone = phone || miembro.phone;
        miembro.email = email || miembro.email;
        miembro.schedule = schedule || miembro.schedule;
        miembro.commission = commission !== undefined ? parseFloat(commission) : miembro.commission;
        miembro.notes = notes || miembro.notes;
        
        await miembro.save();
        res.json({ mensaje: "Personal actualizado", personal: miembro });
    } catch (error) {
        res.status(500).json({ error: "Error al editar personal", detalle: error.message });
    }
});

// Eliminar personal
app.get("/eliminar-personal", async (req, res) => {
    const { id } = req.query;
    if (!id) return res.status(400).json({ error: "Falta id" });

    try {
        const miembro = await Personal.findByPk(id);
        if (!miembro) return res.status(404).json({ error: "Personal no encontrado" });

        await miembro.destroy();
        res.json({ mensaje: "Personal eliminado" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar personal", detalle: error.message });
    }
});

// ============================================
// RUTAS DE CITAS
// ============================================

// Obtener todas las citas
app.get("/citas", async (req, res) => {
    try {
        const citas = await Cita.findAll();
        res.json(citas);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener citas", detalle: error.message });
    }
});

// Obtener una cita por ID
app.get("/citas/:id", async (req, res) => {
    try {
        const cita = await Cita.findByPk(req.params.id);
        if (!cita) return res.status(404).json({ error: "Cita no encontrada" });
        res.json(cita);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener cita", detalle: error.message });
    }
});

// Agregar cita
app.get("/agregar-cita", async (req, res) => {
    const { clientName, clientPhone, serviceName, date, time, staffName, notes, status } = req.query;
    
    if (!clientName || !clientPhone || !serviceName || !date || !time) {
        return res.status(400).json({ error: "Faltan parámetros obligatorios (clientName, clientPhone, serviceName, date, time)" });
    }

    try {
        const nuevo = await Cita.create({ 
            clientName, 
            clientPhone, 
            serviceName, 
            date, 
            time, 
            staffName, 
            notes, 
            status: status || 'Pendiente' 
        });
        res.json({ mensaje: "Cita agregada", cita: nuevo });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar cita", detalle: error.message });
    }
});

// Editar cita
app.get("/editar-cita", async (req, res) => {
    const { id, clientName, clientPhone, serviceName, date, time, staffName, notes, status } = req.query;
    
    if (!id) return res.status(400).json({ error: "Falta id" });

    try {
        const cita = await Cita.findByPk(id);
        if (!cita) return res.status(404).json({ error: "Cita no encontrada" });

        cita.clientName = clientName || cita.clientName;
        cita.clientPhone = clientPhone || cita.clientPhone;
        cita.serviceName = serviceName || cita.serviceName;
        cita.date = date || cita.date;
        cita.time = time || cita.time;
        cita.staffName = staffName || cita.staffName;
        cita.notes = notes || cita.notes;
        cita.status = status || cita.status;
        
        await cita.save();
        res.json({ mensaje: "Cita actualizada", cita: cita });
    } catch (error) {
        res.status(500).json({ error: "Error al editar cita", detalle: error.message });
    }
});

// Eliminar cita
app.get("/eliminar-cita", async (req, res) => {
    const { id } = req.query;
    if (!id) return res.status(400).json({ error: "Falta id" });

    try {
        const cita = await Cita.findByPk(id);
        if (!cita) return res.status(404).json({ error: "Cita no encontrada" });

        await cita.destroy();
        res.json({ mensaje: "Cita eliminada" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar cita", detalle: error.message });
    }
});

// ============================================
// RUTAS DE INVENTARIO
// ============================================

// Obtener todo el inventario
app.get("/inventario", async (req, res) => {
    try {
        const inventario = await Inventario.findAll();
        res.json(inventario);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener inventario", detalle: error.message });
    }
});

// Obtener un item del inventario por ID
app.get("/inventario/:id", async (req, res) => {
    try {
        const item = await Inventario.findByPk(req.params.id);
        if (!item) return res.status(404).json({ error: "Item no encontrado" });
        res.json(item);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener item", detalle: error.message });
    }
});

// Agregar item al inventario
app.get("/agregar-inventario", async (req, res) => {
    const { name, category, quantity, minQuantity, price, supplier, notes } = req.query;
    
    if (!name || !category || !quantity) {
        return res.status(400).json({ error: "Faltan parámetros obligatorios (name, category, quantity)" });
    }

    try {
        const nuevo = await Inventario.create({ 
            name, 
            category, 
            quantity: parseInt(quantity), 
            minQuantity: parseInt(minQuantity) || 5, 
            price: parseFloat(price) || 0, 
            supplier, 
            notes 
        });
        res.json({ mensaje: "Item agregado al inventario", inventario: nuevo });
    } catch (error) {
        res.status(500).json({ error: "Error al agregar item", detalle: error.message });
    }
});

// Editar item del inventario
app.get("/editar-inventario", async (req, res) => {
    const { id, name, category, quantity, minQuantity, price, supplier, notes } = req.query;
    
    if (!id) return res.status(400).json({ error: "Falta id" });

    try {
        const item = await Inventario.findByPk(id);
        if (!item) return res.status(404).json({ error: "Item no encontrado" });

        item.name = name || item.name;
        item.category = category || item.category;
        item.quantity = quantity !== undefined ? parseInt(quantity) : item.quantity;
        item.minQuantity = minQuantity !== undefined ? parseInt(minQuantity) : item.minQuantity;
        item.price = price !== undefined ? parseFloat(price) : item.price;
        item.supplier = supplier || item.supplier;
        item.notes = notes || item.notes;
        
        await item.save();
        res.json({ mensaje: "Item actualizado", inventario: item });
    } catch (error) {
        res.status(500).json({ error: "Error al editar item", detalle: error.message });
    }
});

// Eliminar item del inventario
app.get("/eliminar-inventario", async (req, res) => {
    const { id } = req.query;
    if (!id) return res.status(400).json({ error: "Falta id" });

    try {
        const item = await Inventario.findByPk(id);
        if (!item) return res.status(404).json({ error: "Item no encontrado" });

        await item.destroy();
        res.json({ mensaje: "Item eliminado del inventario" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar item", detalle: error.message });
    }
});

// ============================================
// SERVIDOR
// ============================================

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📦 Base de datos: salon_belleza_db`);
    console.log(`\n📋 Endpoints disponibles:`);
    console.log(`   - Clientes: /clientes, /agregar-cliente, /editar-cliente, /eliminar-cliente`);
    console.log(`   - Servicios: /servicios, /agregar-servicio, /editar-servicio, /eliminar-servicio`);
    console.log(`   - Personal: /personal, /agregar-personal, /editar-personal, /eliminar-personal`);
    console.log(`   - Citas: /citas, /agregar-cita, /editar-cita, /eliminar-cita`);
    console.log(`   - Inventario: /inventario, /agregar-inventario, /editar-inventario, /eliminar-inventario`);
});
