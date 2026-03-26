import {Console, error} from "console"
import express from 'express'; // ESTA debe ser la primera línea
import fs from 'fs';
import bodyParser from 'body-parser';


const app = express();
app.use(bodyParser.json());
// Leer la data del archivo
const readData = () => {
    try {
        const data = fs.readFileSync("./db.json");
        return JSON.parse(data);
    } catch (error) {
        console.log("Error al leer:", error);
    }
};

const writeData = (data) => {
    try {
        fs.writeFileSync("./db.json", JSON.stringify(data));
    } catch (error) {
        console.log("Error al escribir:", error);
    }
};


app.get("/", (req, res) => {
    res.send("Bienvenido a mi primera API Nodejs!");
});



app.get("/books", (req, res) => {
    const data = readData();
    res.json(data.books);
});



app.get("/books/:id", (req, res) => {

    const data = readData();



    const id = parseInt(req.params.id);



    const book = data.books.find((book) => book.id === id);

    res.json(book);
});



app.post("/books", (req, res) => {

    const data = readData();


    const body = req.body; // Aquí recibimos los datos del nuevo libro
    
    // Creamos el nuevo objeto libro con un ID único
    const newBook = {
        id: data.books.length + 1,
        ...body // Copiamos el nombre, autor y año que vienen del cuerpo
    };

    
    data.books.push(newBook); // Lo guardamos en el array
   
   
    writeData(data);          // Sobrescribimos el archivo db.json
    
    
    res.json(newBook);        // Respondemos con el libro creado
});
app.put('/books/:id', (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const body = req.body;

    const index = data.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Libro no encontrado' });
    }

    // actualizar libro: Combinamos los datos actuales con los nuevos del body
    // Usamos llaves {} para objetos, no corchetes []
    data[index] = {
        ...data[index],
        ...body,
        id: id // Nos aseguramos de que el ID no cambie accidentalmente
    };

    writeData(data);

    res.json(data[index]);
});

app.delete("/books/:id", (req, res) => {


  const data = readData();


  const id = parseInt(req.params.id);


  const bookIndex = data.books.findIndex((book) => book.id === id);

  if (bookIndex !== -1) {
    data.books.splice(bookIndex, 1);

    writeData(data);

    
    res.json({ message: "Book deleted successfully" });
  } 
  
  else {
    
    
    res.status(404).json({ message: "Libro no encontrado" });
  }

});


app.listen(3000, () => {

    console.log("El servidor está escuchando en el puerto 3000");
});