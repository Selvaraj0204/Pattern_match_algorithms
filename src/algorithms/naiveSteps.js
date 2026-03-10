export function generateNaiveSteps(text, pattern) {

  let steps = []

  for (let i = 0; i <= text.length - pattern.length; i++) {

    for (let j = 0; j < pattern.length; j++) {

      if (text[i + j] === pattern[j]) {

        steps.push({
          type: "match",
          textIndex: i + j,
          patternIndex: j,
          message: `Match ${text[i + j]}`
        })

      }

      else {

        steps.push({
          type: "mismatch",
          textIndex: i + j,
          patternIndex: j,
          message: `Mismatch ${text[i + j]} ≠ ${pattern[j]}`
        })

        break
      }

    }

    steps.push({
      type: "shift",
      message: "Shift pattern by one"
    })

  }

  return steps
}