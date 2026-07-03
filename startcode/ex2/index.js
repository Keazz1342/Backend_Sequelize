const sequelize = require("./config/database");

const Author = require("./models/Author");
const Book = require("./models/Book");

Author.hasMany(Book);
Book.belongsTo(Author);

async function main() {

    await sequelize.sync({ force: true });

    // Authors

    const author1 = await Author.create({
        name: "Ronan The Best",
        birthYear: 1990
    });

    const author2 = await Author.create({
        name: "Kim Ang",
        birthYear: 1995
    });

    const author3 = await Author.create({
        name: "Namkea",
        birthYear: 2007
    });

    // Books

    await author1.createBook({
        title: "Learning Node",
        publicationYear: 2020,
        pages: 200
    });

    await author1.createBook({
        title: "Master Sequelize",
        publicationYear: 2022,
        pages: 350
    });

    await author2.createBook({
        title: "JavaScript Guide",
        publicationYear: 2019,
        pages: 180
    });

    await author2.createBook({
        title: "Express API",
        publicationYear: 2021,
        pages: 250
    });

    await author3.createBook({
        title: "Database Basics",
        publicationYear: 2023,
        pages: 300
    });

    await author3.createBook({
        title: "Backend Development",
        publicationYear: 2024,
        pages: 400
    });

    // Fetch books by author

    const books = await Book.findAll({
        where: {
            AuthorId: author1.id
        }
    });

    console.log("Books by Ronan");
    console.log(books);

    // Create another book

    await author1.createBook({
        title: "Advanced Node",
        publicationYear: 2025,
        pages: 500
    });

    // Include

    const authors = await Author.findAll({
        include: Book
    });

    console.log(JSON.stringify(authors, null, 2));

}

main();