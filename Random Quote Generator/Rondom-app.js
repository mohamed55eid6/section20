  const quotes = [
      { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
      { text: "Success is not in what you have, but who you are.", author: "Bo Bennett" },
      { text: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },
      { text: "Act as if what you do makes a difference. It does.", author: "William James" },
      { text: "The harder you work for something, the greater you’ll feel when you achieve it.", author: "Unknown" },
      { text: "Dream bigger. Do bigger.", author: "Unknown" },
      { text: "Don’t stop when you’re tired. Stop when you’re done.", author: "Marilyn Monroe" },
      { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
      { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
      { text: "If you can dream it, you can do it.", author: "Walt Disney" }
    ];

    let lastIndex = -1;

    function generateQuote() {
      let index;
      do {
        index = Math.floor(Math.random() * quotes.length);
      } while (index === lastIndex);

      lastIndex = index;

      document.getElementById("quote").textContent = `"${quotes[index].text}"`;
      document.getElementById("author").textContent = `— ${quotes[index].author}`;
    }