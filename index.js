const express = require('express')
const phone = require('./phone.json')
const app = express()
const port = 5000

app.get('/', (req, res) => {
  res.send('Hello World! tryuetr5iutr asdddddddddd')
});

app.get('./phone',(req, res) =>{
res.send(phone);
})

app.get('/phone/:id', (req, res)=>{
    const id = req.params.id;
    console.log('i need data for id: ', id);
    
})
app.listen(port, () => {
  console.log(`Example app listening on port: ${port}`)
})
