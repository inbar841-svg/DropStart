const { Client } = require('pg');

const client = new Client({
    user: 'postgres',
    host: '127.0.0.1',
    database: 'dropstart',
    password: '',
    port: 5432,
});

console.log('Connecting with explicit config...');
console.log(JSON.stringify({
    user: 'postgres',
    host: '127.0.0.1',
    database: 'dropstart',
    port: 5432,
}));

client.connect()
    .then(() => {
        console.log('Connected successfully!');
        return client.query('SELECT 1 as result');
    })
    .then(res => {
        console.log('Query result:', res.rows[0]);
        return client.end();
    })
    .catch(err => {
        console.error('Connection failed:', err);
    });
