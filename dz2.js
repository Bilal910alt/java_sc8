let clothes = [
    { id: 1, name: 'Futbolka', price: 20, size: 'M', color: 'white' },
    { id: 2, name: 'Kurtka', price: 150, size: 'L', color: 'black' },
    { id: 3, name: 'Shtanlar', price: 60, size: 'S', color: 'gray' },
    { id: 4, name: 'Krossovka', price: 120, size: 'M', color: 'white' },
    { id: 5, name: 'Shapka', price: 15, size: 'S', color: 'black' }
]

let kiyimlar=clothes
.filter(rang => rang.color == "white")   
.sort((a,b)=> a.price-b.price).reverse()
.map(ob =>({
    id:`${ob.id}`,
    description:`Mahsulot;'${ob.name}',Narxi;$${ob.price},`,
    short:`${ob.color}-${ob.size}`
    }))
console.log(kiyimlar)