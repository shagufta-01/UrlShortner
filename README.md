# URL Shortener

A simple and responsive URL Shortener web application built using **Node.js, Express.js, MongoDB, EJS, and CSS**.

Convert long URLs into short, easy-to-share links.

## Features

- Generate short URLs from long URLs.
- Redirect short URLs to their original destinations.
- Store URL data in MongoDB Atlas.
- Display previously generated URLs.
- Responsive and clean user interface.
- Display visit counts (when visit tracking is enabled).

## Tech Stack

| Technology    | Purpose                   |
| ------------- | ------------------------- |
| Node.js       | Backend runtime           |
| Express.js    | Server and routing        |
| MongoDB Atlas | Database                  |
| Mongoose      | Database management       |
| EJS           | Template engine           |
| HTML & CSS    | Frontend                  |
| JavaScript    | Client-side functionality |

## Project Structure

```text
shorturl/
│
├── controllers/
│   └── url.js
│
├── models/
│   └── url.js
│
├── routes/
│   ├── url.js
│   └── staticRouter.js
│
├── views/
│   └── Home.ejs
│
├── public/
│   └── css/
│       └── style.css
│
├── connect.js
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/shagufta-01/UrlShortner.git
```

### 2. Navigate to the project folder

```bash
cd UrlShortner
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own MongoDB Atlas connection string.

### 5. Start the application

```bash
npx nodemon index.js
```

Open your browser:

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint        | Description              |
| ------ | --------------- | ------------------------ |
| POST   | `/url`          | Generate a short URL     |
| GET    | `/url/:shortId` | Redirect to original URL |
| GET    | `/`             | Display home page        |
| GET    | `/test`         | Display stored URL data  |

### Example API Request

**POST:** `/url`

```json
{
  "url": "https://www.google.com"
}
```

Example response:

```json
{
  "id": "yF0L5utgV"
}
```

## Environment & Security

- Keep your `.env` file private.
- Never upload database credentials or passwords to GitHub.
- Use your own MongoDB Atlas connection string.

## Author

**Shagufta Fatima**

GitHub: [@shagufta-01](https://github.com/shagufta-01)

---

If you find this project useful, feel free to explore the repository!
