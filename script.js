const books = [
  { 
	  title: "React Billionaire", 
	  pages: 250, 
	  author: {
		  name: 'Alice',
		  age: 35
	  },
	  available: false,
	  price: '101€',
	  tags: ['advanced', 'js', 'react', 'senior']
  },
  { 
	  title: "Advanced JS", 
	  pages: 500, 
	  author: {
		  name: 'Bob',
		  age: 20
	  },
	  available: true,
	  price: '25€',
	  tags: ['advanced', 'js', 'mid-senior']
  },
  { 
	  title: "CSS Secrets", 
	  pages: 320, 
	  author: {
		  name: 'Alice',
		  age: 17
	  },
	  available: true,
	  price: '8€',
	  tags: ['html', 'css', 'junior']
  },
  { 
	  title: "HTML Mastery", 
	  pages: 200, 
	  author: {
		  name: 'Charlie',
		  age: 50
	  },
	  available: false,
	  price: '48€',
	  tags: ['html', 'advanced', 'junior', 'mid-senior']
  },
];

// Snack 1
const longBooks = books.filter((b) => {return b.pages >= 300});
console.log(longBooks);
const longBooksTitles =  longBooks.map ((lb) => {return lb.title});
console.log(longBooksTitles);

// Snack 2

const availableBooks = books.filter((b) => {return b.available === true});
console.log(availableBooks);
const discountedBooks = availableBooks.map((ab) => {
    const discPrice = parseInt(ab.price) - (parseInt(ab.price) * 20 / 100);
    ab.price = `${discPrice} €`;
    return ab});
console.log(discountedBooks);
const fullPricedBook = discountedBooks.find((db) => {return  Number.isInteger(parseFloat(db.price))});
console.log(fullPricedBook);

// Snack 3

const authors = books.map((b) => {return b.author});
console.log(authors);
const areAuthorsadults = authors.every(aut => aut.age > 17);
console.log(areAuthorsadults);
if (areAuthorsadults){
    console.log(authors.sort((a, b) => {return a.age - b.age}));
}
else{
    console.log(authors.sort((a, b) => {return b.age - a.age}));
}

// Snack 4
const etàAutori = authors.map((a) => {return a.age});
const agesSum = etàAutori.reduce((prev, curr) => {return prev + curr}, 0);
console.log(agesSum);
console.log(`l'età media degli Autori è di: ${agesSum / authors.length}`);