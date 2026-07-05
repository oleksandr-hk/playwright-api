import * as z from "zod";

//user response example
const response = [
  {
     "id": 1,
    "email": "john@mail.com",
    "password": "changeme",
    "name": "Jhon",
    "role": "customer",
    "avatar": "https://i.imgur.com/LDOO4Qs.jpg"
  }
]

//user schema
export const User = z.object({
    id: z.number(),
    email: z.string(),
    name: z.string(),
    role: z.enum(["customer", "admin"]),
    avatar: z.string()
});

//user schema
export const Users = z.array(
  User
);

// the parsed result is validated and type safe!
const data = Users.safeParse(response);

// so you can use it with confidence :)
console.log(data);