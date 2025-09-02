const quotes = [
  {
    quote:
      "The greatest glory in living lies not in never falling, but in rising every time we fall.",
  },
  {
    quote: "The way to get started is to quit talking and begin doing.",
  },
  {
    quote: "Life is what happens when you're busy making other plans.",
  },
  {
    quote:
      "The future belongs to those who believe in the beauty of their dreams.",
  },
  {
    quote:
      "Success is not the key to happiness. Happiness is the key to success.",
  },
  {
    quote: "Don't watch the clock; do what it does. Keep going.",
  },
  {
    quote:
      "The only limit to our realization of tomorrow will be our doubts of today.",
  },
  {
    quote: "The only way to do great work is to love what you do.",
  },
  {
    quote:
      "The only limit to our realization of tomorrow will be our doubts of today.",
  },
  {
    quote: "The only way to do great work is to love what you do.",
  },
];

const quote = document.querySelector("#quotes span");

const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = todaysQuote.quote;
