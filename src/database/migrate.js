import path from "path";
import fs from "fs";
import { query } from "./postgres.js";


const getMigrationDir = path.resolve(process.cwd(), 'src', 'migrations')

const runMigrations = async () => {

    const files = fs.readdirSync(getMigrationDir).filter((file) => file.endsWith(".sql")).sort()

    if (files.length === 0) {
        console.log("no migrations found")
        return
    }

    for (let file of files) {
        const getFullPath = path.join(getMigrationDir, file)
        const sql = fs.readFileSync(getFullPath, 'utf-8')
        await query(sql)
    }
}

runMigrations()
    .then(() => {
        console.log("All migrations run successfully");
        process.exit(0);
    })
    .catch((err) => {
        console.log(err)
        process.exit(1);
    });