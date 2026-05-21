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

function findRepeatedPhrases(words, phraseLength) {
  if (phraseLength >= words.length) {
    return [];
  }

  const phraseIndices = {};

  for (let i = 0; i <= words.length - phraseLength; i++) {
    // Build phrase from consecutive words
    const phrase = words.slice(i, i + phraseLength).join(' ');

    if (!phraseIndices[phrase]) {
      phraseIndices[phrase] = [];
    }

    phraseIndices[phrase].push(i);
  }

  const repeatedIndices = [];

  for (const phrase in phraseIndices) {
    if (phraseIndices[phrase].length > 1) {
      repeatedIndices.push(...phraseIndices[phrase]);
    }
  }

  return repeatedIndices;
}

function analyzeTexts(texts, phraseLength) {
  if (texts.length === 0) {
    return [];
  }

  const results = [];

  for (let i = 0; i < texts.length; i++) {
    results.push({
      repeatedPhrases: findRepeatedPhrases(texts[i], phraseLength),
      palindromeBreaks: findPalindromeBreaks(texts[i])
    });
  }

  return results;
}
