let students = [
    { id: 1, name: 'Ali', group: 'A', scores: [80, 75, 90], active: true },
    { id: 2, name: 'Vali', group: 'B', scores: [60, 65, 70], active: false },
    { id: 3, name: 'Sami', group: 'A', scores: [90, 95, 100], active: true },
    { id: 4, name: 'Lola', group: 'B', scores: [85, 80, 75], active: true },
    { id: 5, name: 'Nodir', group: 'C', scores: [40, 55, 60], active: false }
]
let talaba = students

.map(ob => ({
    name:ob.name,
    average:ob.scores.reduce((a,b) => a+b,0)/ob.scores.length.toFixed(2)
}))
console.log(talaba)