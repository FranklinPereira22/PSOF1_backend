const express = require('express')

const app = express()

app.get('/usuarios', (request, response) => {
  response.send('Aqui está a resposta')  
})

app.listen(3000)
/*
1) Tipo de rota / Método HTTP (get-listar, post-criar, put-editar vários, patch-editar um ou delete-deletar)
2)Endereço (www.meusite.com/produtos)
*/