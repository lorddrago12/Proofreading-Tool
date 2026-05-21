# 📝 Proofreading Tool

A lightweight JavaScript utility for analyzing text quality — detecting **repeated phrases** and flagging **non-palindrome word breaks** across one or more text inputs.

---

## Features

- 🔁 **Repeated Phrase Detection** — Finds repeated n-gram phrases within a word array and returns the indices where repetitions occur.
- 🔡 **Palindrome Break Finder** — Scans a list of words and returns the indices of words that are *not* palindromes.
- 📄 **Batch Text Analysis** — Analyze multiple texts in a single call, returning structured results for each.

---

## Installation

No dependencies required. Just copy the functions into your project or import the file directly.

```bash
# Clone the repo
git clone https://github.com/your-username/proofreading-tool.git
cd proofreading-tool
```

---

## Usage

### `isPalindrome(word)`

Returns `true` if the given word is a palindrome (case-insensitive).

```js
isPalindrome("racecar"); // true
isPalindrome("hello");   // false
```

| Parameter | Type   | Description              |
|-----------|--------|--------------------------|
| `word`    | string | The word to check        |

**Returns:** `boolean`

---

### `findPalindromeBreaks(words)`

Returns an array of indices where words in the list are **not** palindromes.

```js
findPalindromeBreaks(["racecar", "hello", "level", "world"]);
// [1, 3]  → "hello" and "world" are not palindromes
```

| Parameter | Type     | Description                        |
|-----------|----------|------------------------------------|
| `words`   | string[] | Array of words to evaluate         |

**Returns:** `number[]` — indices of non-palindrome words

---

### `findRepeatedPhrases(words, phraseLength)`

Scans a word array for repeated n-gram phrases of a given length and returns the starting indices of all repetitions.

```js
findRepeatedPhrases(["the", "cat", "sat", "the", "cat"], 2);
// [0, 3]  → "the cat" appears at index 0 and 3
```

| Parameter      | Type     | Description                                      |
|----------------|----------|--------------------------------------------------|
| `words`        | string[] | Array of words to scan                           |
| `phraseLength` | number   | Number of consecutive words that form a phrase   |

**Returns:** `number[]` — starting indices of all repeated phrases

---

### `analyzeTexts(texts, phraseLength)`

Batch-analyzes multiple texts, returning both repeated phrase indices and palindrome break indices for each.

```js
const texts = [
  ["the", "cat", "sat", "the", "cat"],
  ["racecar", "hello", "level"]
];

analyzeTexts(texts, 2);
/*
[
  { repeatedPhrases: [0, 3], palindromeBreaks: [2] },
  { repeatedPhrases: [],     palindromeBreaks: [1] }
]
*/
```

| Parameter      | Type       | Description                                          |
|----------------|------------|------------------------------------------------------|
| `texts`        | string[][] | Array of word arrays (one per text to analyze)       |
| `phraseLength` | number     | Phrase length to use for repeated phrase detection   |

**Returns:** `Array<{ repeatedPhrases: number[], palindromeBreaks: number[] }>`

---

## API Reference Summary

| Function                              | Returns     | Description                                  |
|---------------------------------------|-------------|----------------------------------------------|
| `isPalindrome(word)`                  | `boolean`   | Checks if a word is a palindrome             |
| `findPalindromeBreaks(words)`         | `number[]`  | Indices of non-palindrome words              |
| `findRepeatedPhrases(words, n)`       | `number[]`  | Indices of repeated n-gram phrase starts     |
| `analyzeTexts(texts, n)`             | `object[]`  | Full analysis results per text               |

---

## Edge Cases

- Empty arrays return `[]` for all functions.
- `findRepeatedPhrases` returns `[]` if `phraseLength >= words.length`.
- All palindrome checks are **case-insensitive**.

---

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---
