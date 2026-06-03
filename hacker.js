
const randomdelay = () => {
    return new Promise((resolve, reject) => {
        let timeout = 2 + 4 * Math.random()
        setTimeout(() => { resolve() }, timeout * 1000)
    })
}

const hack = async (item) => {
    await randomdelay()
    const div = document.createElement("div")
    div.innerHTML = item
    document.body.append(div)
}


function main() {
    let intervalId = setInterval(() => {
        let last = document.body.lastElementChild
        if (last.innerHTML.endsWith("...")) {
            last.innerHTML = last.innerHTML.slice(0, last.innerHTML.length - 3)
        }
        else {
            last.innerHTML += "."
        }
    }, 300)
}

let text = [
    "Initializing Hacking",
    "Now reading your data",
    "Reading Your files",
    "Password Files detected",
    "Sending all passwords and personal files to server",
    "Cleaning Up"
]


const run = async () => {
    for (const item of text) {
        await hack(item)
    }
    clearInterval(intervalId) 
}

run()
main()
