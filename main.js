function isPalindrome(word) {
  const lowerWord = word.toLowerCase();
  const reversed = lowerWord.split('').reverse().join('');

  if (reversed === lowerWord) {
    return true;
  }
  return false;
}

function findPalindromeBreaks(words) {
  if (words.length === 0) {
    return [];
  }

  const breaks = [];

  for (let i = 0; i < words.length; i++) {
    const lowerWord = words[i].toLowerCase();
    const reversed = lowerWord.split('').reverse().join('');

    if (reversed !== lowerWord) {
      breaks.push(i);
    }
  }

  return breaks;
}
