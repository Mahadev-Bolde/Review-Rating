# Comment Rating Application

A React-based comment rating system that allows users to submit comments with usernames and star ratings. Built with React, Vite, Formik for validation, and Tailwind CSS for styling.

## Features

- ⭐ Star-based rating system (1-5 stars)
- 💬 Comment submission with validation
- 👤 Username support
- 🎨 Responsive design with Tailwind CSS
- ✅ Form validation with Formik
- 🔄 Real-time comment updates

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

---

## Components Documentation

### App.jsx

Main application wrapper component that renders the Comments system.

**Purpose:** Entry point for the application, provides the overall layout structure.

**Props:** None

**Usage:**
```jsx
import App from './App';

export default App;
```

**Features:**
- Centered flexbox layout
- Full-width responsive container

---

### Comments.jsx

Displays all submitted comments with their ratings and integrates the comment submission form.

**Purpose:** Manages comment state and displays the list of comments along with the form for adding new comments.

**Props:**
- None (manages internal state)

**State:**
- `comments`: Array of comment objects containing `username`, `comment`, and `rating`

**Usage:**
```jsx
import Comments from './Comments';

function MyComponent() {
  return <Comments />;
}
```

**Comment Object Structure:**
```javascript
{
  username: string,      // Username of the commenter
  comment: string,       // Comment text (max 100 characters)
  rating: number         // Star rating (1-5)
}
```

**Features:**
- Initial sample comment included
- Displays comments in a grid layout with cards
- Star rating visualization (★ symbols)
- Responsive card layout
- Real-time comment addition

---

### CommentsForm.jsx

Form component for submitting new comments with full validation.

**Purpose:** Handles user input for comments with integrated form validation using Formik.

**Props:**
- `addNewComment` (function, required): Callback function to handle new comment submission
  - Receives: comment object `{ username, comment, rating }`

**Usage:**
```jsx
import CommentsForm from './CommentsForm';

function MyComponent() {
  const handleAddComment = (newComment) => {
    console.log(newComment);
  };

  return <CommentsForm addNewComment={handleAddComment} />;
}
```

**Form Fields:**
1. **Username**
   - Type: text
   - Max length: 15 characters
   - Required: Yes
   - Validation: Cannot be empty, must be ≤ 15 characters

2. **Comment**
   - Type: textarea
   - Max length: 100 characters
   - Required: Yes
   - Validation: Cannot be empty, must be ≤ 100 characters

3. **Rating**
   - Type: number
   - Range: 1-5
   - Default: 1
   - Required: Yes
   - Validation: Must be between 1 and 5

**Features:**
- Real-time error display
- Form reset after successful submission
- Input validation with helpful error messages
- Number input with min/max constraints

---

## Validation Rules

| Field | Rules |
|-------|-------|
| Username | Required, max 15 characters |
| Comment | Required, max 100 characters |
| Rating | Required, must be 1-5 |

## Technologies Used

- **React**: UI library
- **Vite**: Build tool and dev server
- **Formik**: Form validation
- **Tailwind CSS**: Styling
- **ESLint**: Code quality

## Project Structure

```
src/
├── App.jsx           # Main application component
├── Comments.jsx      # Comments display component
├── CommentsForm.jsx  # Comment submission form
└── App.css          # Styles
```
