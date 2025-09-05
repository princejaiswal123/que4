const express = require('express')
  const fs = require('fs')
   const app = express()
 const PORT = 3000

app.use(express.json())
 const getData = () => JSON.parse(fs.readFileSync('db.json'));
  const saveData = (data) => fs.writeFileSync('db.json', JSON.stringify(data, null, 2))
app.post('/books', (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json({ error: 'All fields are required' });
  }
    const db = getData()
      const newBook = {
    id: Date.now().toString(),
    title,
    author,
    year
  };

  db.books.push(newBook);
  saveData(db);

  res.status(201).json(newBook);
})
    app.get('/books', (req, res) => {
  const db = getData();
  res.json(db.books);
})

  app.get('/books/:id', (req, res) => {
    const db = getData();
  const book = db.books.find(b => b.id === req.params.id)
  if (!book) return res.status(404).json({ error: 'Book not found' })
  res.json(book);
}) 
app.put('/books/:id', (req, res) => {
  const { title, author, year } = req.body
    const db = getData()
   const book = db.books.find(b => b.id === req.params.id);
  if (!book) return res.status(404).json({ error: 'Book not found' });

  if (title) book.title = title
   if (author) book.author = author
    if (year) book.year = year

  saveData(db);
  res.json(book);
})
    app.delete('/books/:id', (req, res) => {
  const db = getData();
   const index = db.books.findIndex(b => b.id === req.params.id)
  if (index === -1) return res.status(404).json({ error: 'Book not found' })

    const deleted = db.books.splice(index, 1);
     saveData(db);
  res.json(deleted[0]);
})
app.get('/books/search', (req, res) => {
    const { author, title } = req.query;
    const db = getData();

  let results = db.books;

  if (author) {
    results = results.filter(b =>
      b.author.toLowerCase().includes(author.toLowerCase())
    );
  }

  if (title) {
    results = results.filter(b =>
      b.title.toLowerCase().includes(title.toLowerCase())
    );
  }
  if (results.length === 0) {
    return res.status(404).json({ message: 'No books found' });
  }
  res.json(results);
})
app.use((req, res) => {
  res.status(404).json({ error: '404 Not Found' });
})
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})