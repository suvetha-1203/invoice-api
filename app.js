const fastify = require("fastify")({
    logger: true
});

const client = require("./db");


// GET invoice by ID
fastify.get("/invoice/:id", async (request, reply) => {

    const id = request.params.id;

    try {

        const result = await client.query(
            "SELECT * FROM invoices WHERE invoice_id = $1",
            [id]
        );

        if (result.rows.length === 0) {

            return {
                message: "Invoice not found"
            };
        }

        return result.rows[0];

    } catch (error) {

        console.error(error);

        return {
            message: "Database error"
        };
    }
});


// Start server
const start = async () => {

    try {

        await fastify.listen({
            port: 3000
        });

        console.log("Server running on http://localhost:3000");

    } catch (err) {

        fastify.log.error(err);

        process.exit(1);
    }
};

start();

