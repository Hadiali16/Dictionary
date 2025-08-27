const input = document.querySelector(".input")
const meaning1 = document.querySelector(".meaning1")
const meaning2 = document.querySelector(".meaning2")
const meaning3 = document.querySelector(".meaning3")
const pos = document.querySelector(".pos")

input.addEventListener("input", () => {
    getMeaning()
})

const getMeaning = async () => {
    if (input.value.trim() === "") {
        meaning1.innerText = ""
        meaning2.innerText = ""
        meaning3.innerText = ""
        pos.innerText = ""
        return
    }

    let Base_URL = `https://api.dictionaryapi.dev/api/v2/entries/en/${input.value}`

    try {
        let response = await fetch(Base_URL)
        let data = await response.json()

        // 🔹 Check wrong word before accessing data[0]
        if (data.title) {
            meaning1.innerText = "❌ No definition found"
            meaning2.innerText = ""
            meaning3.innerText = ""
            pos.innerText = ""
            console.log("Wrong Word")
            return
        }

        console.log(data[0].word)

        let defs = data[0].meanings[0].definitions
        let posv = data[0].meanings[0].partOfSpeech

        meaning1.innerText = defs[0]?.definition || ""
        meaning2.innerText = defs[1]?.definition || ""
        meaning3.innerText = defs[2]?.definition || ""
        pos.innerText = posv || ""

    } catch (err) {
        console.log("Error:", err)
        meaning1.innerText = "⚠️ Error fetching definition"
        meaning2.innerText = ""
        meaning3.innerText = ""
        pos.innerText = ""
    }
}

