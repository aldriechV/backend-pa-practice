const express = require("express");
// const { randomUUID } = require("crypto"); // just makes a random number
const pool = require("./db"); // establishes conenection from db.js

const app = express();
app.use(express.json());

// Temporary Storage
// const memory = [];

//GET Deployment
app.get("/deployments/:id", async (req, res) => {

    try {
        const result = await pool.query(
            `SELECT * FROM deployments 
             WHERE id = $1 AND deleted = FALSE`, // SQL to find deployment provided it isn't deleted
            [req.params.id] // requesting the id from the URL parameter
        );

        if (result.rows.length === 0) {
            // Error code if we can't find the deployment, due to user error 
            return res.status(404).json({
                error: "Deployment not found"
            });
        }

        // returns it if we find it 
        res.json(result.rows[0]);

    } catch (error) {
        // If there is an error on PostgreSQL side
        console.error(error);
        res.status(500).json({ error: "Failed to retrieve deployment" });
    }

    /*
    const deployment = memory.find(
        item => item.id === req.params.id
    );

    // Error code if we can't find the deployment 
    if (!deployment || deployment.deleted) {
        return res.status(404).json({
            message: "Deployment not found"
        });
    }

    // Status return code when we are successful
    res.status(200).json({
        id: deployment.id,
        status: deployment.status
    });
    */

});

//POST Deployment
app.post("/deployments", async (req, res) => {
    try {
        const { project_name } = req.body;

        //SQL queries are used now because we're storing the data in PostgreSQL instead of memory
        const result = await pool.query(
            `INSERT INTO deployments (project_name)
             VALUES ($1)
             RETURNING *`,
            [project_name] //should be capital case instead of snake case, but we are using snake case because it is the convention for PostgreSQL
        );

        //Missing a 400 error code


        // Success status code
        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to create deployment" });
    }

    /* 
    // Error 400 in case something happens on user side
    if (!projectName) {
        return res.status(400).json({
            message: "Project name and repository URL are required"
        });
    }

    const entry = {
        id: randomUUID(),
        message: "Deployment request received",
        projectName: projectName,
        status: "QUEUED",
        deleted: false
    };

    memory.push(entry);

    // success status 
    res.status(201).json(entry);
    */
}); 

app.delete("/deployments/:id", async (req, res) => {

    try {
        const result = await pool.query(
            `UPDATE deployments
             SET deleted = TRUE
             WHERE id = $1 AND deleted = FALSE
             RETURNING *`, // Find the ID of a not yet deleted deployment and set it to deleted
            [req.params.id] //Once again requesting the parameter ID from our user
        );

        if (result.rows.length === 0) {
            // Error code if we can't find the deployment, due to user error
            return res.status(404).json({
                error: "Deployment not found"
            });
        }

        // Success status code
        res.json({ message: "Deployment deleted successfully" });

    } catch (error) {
        // If there is an error on PostgreSQL side
        console.error(error);
        res.status(500).json({ error: "Failed to delete deployment" });
    }

    /*
    // Find the deployment in memory, just an array method as the memory is not yet stored in PostgreSQL
    const deployment = memory.find(
        item => item.id === req.params.id
    );

    if (!deployment || deployment.deleted) {
        return res.status(404).json({
            message: "Deployment not found"
        });
    }

    //Setting deletion property to true
    deployment.deleted = true;

    res.status(200).json({
        message: "Deployment deleted successfully",
        id: deployment.id
    });
    */
    
});


// Starts the server
app.listen(3000, () => {
    console.log("Server running on port 3000");
}); 