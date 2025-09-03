const loading = document.getElementById("loading")
const containerPosts =document.getElementById("container-posts")
const url = "https://jsonplaceholder.typicode.com/posts"

async function getAllPosts() {
    const response = await fetch(url)
    console.log(response)

    const data = await  response.json()
    console.log(data)
    
    loading.classList.add("esconder")
    
    data.map((post)=>{
        const titulo = document.createElement("h2")
        const texto = document.createElement("p")
        const link = document.createElement("a")
        const divpost = document.createElement("div")
        
        titulo.innerText = post.title
        texto.innerText = post.body
        link.innerText = "ler post"
        link.setAttribute("href","/post.html?id=${post.id}")

        divpost.appendChild(titulo)
        divpost.appendChild(texto)
        divpost.appendChild(link)
        
        containerPosts.appendChild(divpost)

    }
)
}
getAllPosts()