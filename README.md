# Shortly - A URL Shortening App

A responsive URL shortening application built with React and Tailwind CSS. This project allows users to shorten long URLs, copy them instantly, and manage their links with persistent storage.

## Live Demo

- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## Features

* Shorten long URLs using an external API
* Copy shortened links to clipboard with one click
* Persist shortened links using localStorage
* Responsive design across mobile and desktop
* Input validation and error handling
* Deleting the displayed URL shortening link

## What I Learned

This project strengthened my understanding of:

* Integrating external APIs using fetch
* Handling asynchronous operations in React
* Structuring applications with reusable components
* Creating and using custom React hooks
* Managing and persisting state with localStorage

## Built With

* React (Vite)
* Tailwind CSS
* JavaScript (ES6+)
* TinyURL API (For URL shortening)

## Installation & Setup

Clone the repository:

```bash
git clone https://github.com/rhodalewi/Shortly
cd Shortly
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

## How It Works

1. The user inputs a URL
2. A request is sent to the TinyURL API
3. A shortened URL is returned
4. The result is displayed and stored in localStorage
5. The user can copy and reuse the shortened link
6. Users can delete the displayed link


## Challenges and Solutions

One of the main challenges was handling API reliability and browser restrictions such as CORS. This was resolved by switching to a more stable API that supports direct client-side requests.

Handling long URLs without breaking the layout required implementing proper text truncation and responsive design techniques.

## Future Improvements

* Add animations and transitions
* Improve form validation before API requests
* Introduce toast notifications for better feedback
* Enhance accessibility and keyboard navigation

## Author

- Portfolio - [Alewi Rhoda Oyinkansola](https://my-portfolio-oyinkansola.vercel.app/)
- Frontend Mentor - [@rhodalewi](https://www.frontendmentor.io/profile/rhodalewi)

