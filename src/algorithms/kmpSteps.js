export function generateKMPSteps(pattern) {

    let lps = new Array(pattern.length).fill(0)

    let len = 0
    let i = 1

    let steps = []

    while (i < pattern.length) {

        if (pattern[i] === pattern[len]) {

            len++
            lps[i] = len

            steps.push({
                message: `LPS[${i}] = ${len}`
            })

            i++

        }

        else {

            if (len !== 0) {

                len = lps[len - 1]

            }

            else {

                lps[i] = 0

                steps.push({
                    message: `LPS[${i}] = 0`
                })

                i++

            }

        }

    }

    return steps
}