
class Book {
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }
    public getInfo(): string {
        return `${this.title} - ${this.author}`;
    }
}
class Library {
    private books: Book[] = [];
    public addBook(book: Book): void {
        this.books.push(book);
    }
    public viewBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getInfo()}`);
        });
    }
}
let b1 = new Book("Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
let b2 = new Book("Lão Hạc", "Nam Cao");
let b3 = new Book("Chí Phèo", "Nam Cao");
let b4 = new Book("Tắt Đèn", "Ngô Tất Tố");
let b5 = new Book("Số Đỏ", "Vũ Trọng Phụng");
let library = new Library();
library.addBook(b1);
library.addBook(b2);
library.addBook(b3);
library.addBook(b4);
library.addBook(b5);
library.viewBooks();
