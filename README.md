# Savewyze Frontend (React)

This is the React frontend for the Savewyze application. It communicates with the Laravel backend API to fetch, filter, search transactions, and create new transactions.

---

## Requirements

- Node.js 18+
- npm 9+
- Browser (Chrome, Firefox, Safari, etc.)

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd <frontend-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure API Base URL

Update the API base URL in `src/api.js` to point to your backend:

```js
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // Replace with your backend URL
});

export default api;
```

### 4. Run the application

```bash
npm start
```

This will start the app in development mode at `http://localhost:3000`.

### 5. Build for production

```bash
npm run build
```

The production-ready files will be generated in the `build` folder.

---

## Testing

The frontend uses React Testing Library and Jest for testing.

Run tests with:

```bash
npm test
```

Make sure the test files are placed alongside your components or in `__tests__` folders.

---

## Notes

- Ensure the backend is running and accessible via the API base URL.

- The frontend supports:

  - Pagination
  - Filtering by transaction type
  - Date range filtering
  - Search by reference
  - Transaction summary display

- Adjust the `perPage` value in `TransactionList.js` if you need more items per page.

---

## Contact

For issues or contributions, please open an issue or pull request on the repository.
