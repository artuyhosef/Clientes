'use strict'

const clientes = [
    'itadori@gmail.com',
    'megumi@gmail.com',
    'nobara@gmail.com'
]

console.log("segundo clientes", clientes[1])

const cliente1 = {
    "nome":"itadori",
    "email":"itadori@gmail.com"

}
console.log ("celular do cliente", cliente1.celular)

//JSON

const clientes_sp = [
    {"nome":"itadori", "email":"itadori@gmail.com", "celular":"11949215056", "cidade":"itapevi"},
    {"nome":"megumi", "email":"megumi@gmail.com", "celular":"11984093634", "cidade":"barueri"},
    {"nome":"nobara", "email":"nobara@gmail.com", "celular":"11958952363", "cidade":"araçariguama"}    
]

function exibirRelatorio (cliente) {
    console.log("nome:", cliente.nome),
    console.log("email:", cliente.email),
    console.log("celular:", cliente.celular)
}

console.log (clientes_sp[1].email)

clientes_sp.forEach(cliente => console.log(cliente.email))

clientes_sp.forEach(exibirRelatorio)

const clienteItapevi = clientes_sp.filter(cliente => cliente.cidade == "itapevi")

console.log("-----CLIENTES ITAPEVI-----")
clienteItapevi.forEach(exibirRelatorio)