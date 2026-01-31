const { log } = require('console');
const http = require('http');

//destructuration
const{add,soustraire} =require('./math');
// importer tt le module

// ********************************************
// Création d'un server http basique
// ********************************************
const server = http.createServer((req,res) =>{
    res.statusCode = 200;
    res.setHeader('Content-Type','text/plain');
    res.end(`Opérations !\n 5 + 3 =${add(5,3)} \n  5 - 3 =${soustraire(5,3)}`);
});

//le serveur ecoute sur le port
server.listen(3000, () =>{
    console.log('Server running à l\'adresse http://localhost:3000/');
});