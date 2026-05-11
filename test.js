const fastify = require('fastify')({ logger: true });

// 🔹 In-memory DB (dummy data)
let invoices = {
    "1111": { status: "Cancelled", reason: "No job found" },
    "2222": { status: "AP Review", reason: "Duplicate invoice" },
    "3333": { status: "In Progress", reason: "Processing ongoing" }
};


// 🚀 GET all invoices
fastify.get('/invoices', async (request, reply) => {
    return invoices;
});


// 🚀 GET single invoice
fastify.get('/invoice/:id', async (request, reply) => {
    const id = request.params.id;

    if (!invoices[id]) {
        return { message: "Invoice not found" };
    }

    return invoices[id];
});


// 🚀 POST (create invoice)
fastify.post('/invoice', async (request, reply) => {
    const { invoice_id, status, reason } = request.body;

    invoices[invoice_id] = { status, reason };

    return { message: "Invoice created successfully" };
});


// 🚀 PUT (update invoice)
fastify.put('/invoice/:id', async (request, reply) => {
    const id = request.params.id;

    if (!invoices[id]) {
        return { message: "Invoice not found" };
    }

    const { status, reason } = request.body;

    invoices[id] = { status, reason };

    return { message: "Invoice updated successfully" };
});


// 🚀 DELETE invoice
fastify.delete('/invoice/:id', async (request, reply) => {
    const id = request.params.id;

    if (!invoices[id]) {
        return { message: "Invoice not found" };
    }

    delete invoices[id];

    return { message: "Invoice deleted successfully" };
});


// 🚀 Start server
const start = async () => {
    try {
        await fastify.listen({ port: 3000 });
        console.log("Server running on http://localhost:3000");
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();