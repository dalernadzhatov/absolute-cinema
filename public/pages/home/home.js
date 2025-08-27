import { User } from "../../../src/entities/user/model";
import {register} from "../../../src/entities/user/api"
import { Myinput } from "../../../mayInput";

const app = document.querySelector("#app")


export function init() {
  console.log("hjhjh");

  const user = new User(
    "shaxram", "1234", "email@gmail.com", "samurai", "shacra, Nadjarov"
  )

  console.log(user);

  
  console.log(register(user));
  
const  usernameInput = Myinput("username","text", "Username","/icons/username.svg")

document.body.appendChild(usernameInput)
}

