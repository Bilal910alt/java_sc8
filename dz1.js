let books = [
    { id: 1, title: 'JavaScript boshlang’ich', pages: 1000, genre: 'programming', rating: 4.5},
    { id: 2, title: 'Uzuklar hukmdori', pages: 1200, genre: 'fantasy', rating: 4.9 },
    { id: 3, title: 'CSS chuqur o‘rganish', pages: 700, genre: 'programming', rating: 4.3 },
    { id: 4, title: 'Garri Potter', pages: 800, genre: 'fantasy', rating: 4.8 },
    { id: 5, title: 'JavaScript algoritmlari', pages: 600, genre: 'programming', rating: 4.7 }
];

let KItob = books
.filter(books => books.genre == "programming")     
.sort((a, b) => a.pages - b.pages)                
.map(books => ({                                   
    id: `Id - ${books.id}`,
    info:`Kitob "${books.title}" ${books.pages} sahifa va reytingi ${books.rating}`
    }));

console.log(KItob);

