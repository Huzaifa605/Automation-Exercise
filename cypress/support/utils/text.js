// Assertion helper: compares trimmed text so markup whitespace doesn't matter.
export const haveTrimmedText = (expected) => ($el) => {
  expect($el.text().trim()).to.eq(expected)
}

// "Rs. 500" -> 500
export const parsePrice = (text) => Number(text.replace(/[^\d]/g, ''))
