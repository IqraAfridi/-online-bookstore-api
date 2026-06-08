# Online Bookstore Management API

## Setup
1. Clone the project
2. Run `npm install`
3. Create a `.env` file and add your MONGO_URI
4. Run `npm run dev`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/books | Get all books |
| GET | /api/books/:id | Get single book |
| POST | /api/books | Add a new book |
| PUT | /api/books/:id | Update a book |
| DELETE | /api/books/:id | Delete a book |
| GET | /api/books?author=xyz | Search by author |
| GET | /api/books?genre=xyz | Search by genre |
| GET | /api/books?page=1&limit=5 | Pagination |