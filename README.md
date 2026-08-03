# Keep Todo App

A simple Google Keep-inspired notes application built with Node.js, Express, EJS, and MongoDB.

## Features

- Create notes
- View all notes
- Edit notes
- Delete notes
- Responsive Keep-style interface

## Requirements

- Node.js
- MongoDB running locally on port `27017`

## Setup

```bash
npm install
npm start
```

Then open [http://localhost:4009](http://localhost:4009).

The application uses the MongoDB database named `keep` at:

```text
mongodb://127.0.0.1:27017/keep
```

## Project Structure

```text
server.js          Express server and MongoDB routes
views/home.ejs     Home page
views/todo.ejs     Notes board
views/edit.ejs     Note editor
```

