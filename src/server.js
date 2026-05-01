const express = require('express');
const cors    = require('cors');
const fs      = require('fs');
const path    = require('path');

//          cd src
///         node server.js


const app    = express();
const FITXER = path.join(__dirname, 'KevinTimusdam', 'fixer.txt');

app.use(cors());
app.use(express.json());

// Ex1+2
app.post('/HolaKevinTimus', (req, res) => {
  const text = req.body.text;
  fs.writeFileSync(FITXER, text);
  res.json(text);
})

/*Ex 3
app.post('/crearCarpeta', (req, res) => {
  fs.mkdirSync('./KevinTimusdam/KevinTimusdam');
  res.json({ ok: true });
})

 */

//Ex 4 + 5
app.get('/tree', (req, res) => {
  const arrelSistema = 'C:\\';
  const carpetasArchivos = fs.readdirSync(arrelSistema);

  const Archivos = carpetasArchivos.filter(Fixero => {
    try {
      const rutaCompleta = path.join(arrelSistema, Fixero);
      return fs.statSync(rutaCompleta).isFile();
    } catch (e) {
      return false;
    }
  })
  const extensiones = Archivos.map(extension => path.extname(extension));

  res.json(extensiones);
})

/* Ex 6
app.post('/copiar', (req, res) => {
  const { NombreFixero } = req.body;
  const origen = path.join(__dirname, 'KevinTimusdam', NombreFixero);
  const desti  = path.join(__dirname, 'KevinTimusdam', 'KevinTimusdam2', NombreFixero);
  fs.copyFileSync(origen, desti);
  res.json({ ok: true });
});

 */

// Ex 7
app.post('/copiarYNombre', (req, res) => {
  const { NombreFixero } = req.body;
  const origen = path.join(__dirname, 'KevinTimusdam', NombreFixero);
  const desti  = path.join(__dirname, 'KevinTimusdam', 'KevinTimusdam2', 'NombreMuyNuevo');
  fs.copyFileSync(origen, desti);
  res.json({ ok: true });
});
app.listen(3000, () => console.log('Servidor a http://localhost:3000'));

// Ex 8 + 9
app.post('/contenido', (req, res) => {
  const contenido = fs.readFileSync(FITXER, 'utf8');
  console.log(contenido);
  res.json({contenido})
})

//Ex 10
app.get('/contar', (req, res) => {
  const ruta = req.query.ruta;
  const contenido = fs.readdirSync(ruta);

  var cantFitx = 0;
  var cantCarp = 0;

  contenido.forEach(contenido => {
    try {
      const rutaCompleta = path.join(ruta, contenido);
      if (fs.statSync(rutaCompleta).isFile()) {
        cantFitx++;
      } else {
        cantCarp++;
      }
    } catch (e) {
      console.log(e);
    }
  })
  res.json({cantFitx,cantCarp});
})
