

# 📖 Wordly Dictionary

A simple, clean, and responsive web-based English dictionary that fetches word definitions, pronunciations, examples, and synonyms using the [Free Dictionary API](https://dictionaryapi.dev/).

----------

## ✨ Features

-   **Instant Word Lookup** — Search any English word and get results in real time.
    
-   **Phonetic Pronunciation** — Displays the phonetic spelling of the word.
    
-   **Audio Playback** — Listen to the word's pronunciation (when available).
    
-   **Part of Speech** — Identifies whether the word is a noun, verb, adjective, etc.
    
-   **Definitions & Examples** — Shows the primary definition along with a usage example.
    
-   **Synonyms** — Lists related words to expand your vocabulary.
    
-   **Error Handling** — Gracefully handles invalid or missing words with clear messages.
    
-   **Responsive Design** — Works smoothly on both desktop and mobile devices.
    
-   **Smooth Animations** — Fade-in effect for a polished user experience.
    

----------

## 🛠️ Tech Stack


| Technology  | Purpose| 
| :--- | :---: | ---: |
| HTML5 | Semantic page structure
| CSS3 | Styling, animations, and responsive layout
| avaScript | API integration and DOM manipulation

[Free Dictionary API](https://dictionaryapi.dev/)

Word data source

----------

## 📁 Project Structure

plain

```plain
wordly-dictionary/
├── index.html      # Main HTML page
├── style.css       # Stylesheet with responsive design
├── script.js       # JavaScript for API calls and UI updates
└── README.md       # Project documentation
```

----------

## 🚀 Getting Started

1.  **Clone or download** the project files.
    
2.  **Open** `index.html` in any modern web browser.
    
3.  **Type a word** into the search box and hit **Search**.
    
4.  **View results** — definition, pronunciation, example, and more!
    

> ⚠️ **Note:** An active internet connection is required to fetch data from the Free Dictionary API.

----------

## 📸 How It Works
| Step | Action |
|--|--|
| 1 | User enters a word in the search input |
| 2 |JavaScript fetches data from `https://api.dictionaryapi.dev/api/v2/entries/en/{word}`|
| 3 | The first meaning, definition, example, and synonyms are displayed |
| 4 | If an audio file is available, it is loaded into the audio player |
| 5 | If the word is not found, an error message is shown |

----------

## 🎨 Customization

You can easily tweak the appearance by editing `style.css`:

-   **Primary color**: Change `#2d6cdf` to your preferred brand color.
    
-   **Container width**: Adjust `max-width: 700px` in `.container`.
    
-   **Animation speed**: Modify `animation: fadeIn .4s ease` in `#result`.
    

----------

## 🔌 API Reference

This project uses the **Free Dictionary API** (no API key required).

plain

```plain
GET https://api.dictionaryapi.dev/api/v2/entries/en/{word}
```

[Official Documentation →](https://dictionaryapi.dev/)

----------

## 🐛 Known Limitations

-   Only the **first definition** of the **first meaning** is displayed.
    
-   Synonyms are limited to those provided for the first definition.
    
-   Audio pronunciation availability depends on the API's data.
    

----------

## 📄 License

This project is open source and available under the [MIT License.](https://github.com/okothcodes-commits/wordly_dictionary)

----------

## 🙌 Acknowledgments

-   Data provided by [Free Dictionary API](https://dictionaryapi.dev/)
    
-   Built with vanilla HTML, CSS, and JavaScript — no frameworks required!
    

----------

Made with ❤️ for word lovers everywhere.
