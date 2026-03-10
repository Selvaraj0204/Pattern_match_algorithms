export function generateRabinSteps(text, pattern) {

    const base = 256
    const mod = 101

    let steps = []

    let pHash = 0
    let tHash = 0

    let m = pattern.length

    for (let i = 0; i < m; i++) {

        pHash = (base * pHash + pattern.charCodeAt(i)) % mod
        tHash = (base * tHash + text.charCodeAt(i)) % mod

    }

    steps.push({
        message: `Pattern Hash = ${pHash}`
    })

    for (let i = 0; i <= text.length - m; i++) {

        steps.push({
            message: `Window Hash = ${tHash}`
        })

        if (pHash === tHash) {

            steps.push({
                message: "Hash matched → verify characters"
            })

        }

        if (i < text.length - m) {

            tHash = (base * (tHash - text.charCodeAt(i) * Math.pow(base, m - 1)) + text.charCodeAt(i + m)) % mod

            if (tHash < 0) tHash += mod

        }

    }

    return steps
}