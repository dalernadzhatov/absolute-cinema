function Myinput(id, type, placeholder) {
 const wrapper = document.createElement("div")
 wrapper.className = "input-wrapper"

 const input = document.createElement("input")
 input.id = id 
 input.name = id 
 input.type = type 
 input.placeholder = placeholder

 const img = document.createElement("img")
 img.src = icounUrl;
 img.alt = icounUrl.split("/").pop();



 wrapper.append(input,img)

 return wrapper
}
 

 export {Myinput}

