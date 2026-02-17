import http from "@/services/http"

export const registerUser = async (user: any) => {
  return http.post('/users', user)
}

export const loginAPI = (data: { email: string; password: string }) => {
  return http.post("/auth/login", data)
}


export const registerAPI = (data: {name: string, email: string, password: string }) => {
  return http.post("/auth/register", data)
}

export const loginUser = async (email: string, password: string) => {
  // const response = await axios.get(
  //   API_URL + "?email=" + email + "&password=" + password
  // )
  // return response.data
}

export const getUserByEmail = async (email: string) => {
  // const response = await axios.get(API_URL + "?email=" + email)
  // return response.data
}
export const updatePassword = async (id: number, password: string) => {
  // await fetch("http://localhost:3000/users/" + id, {
  //   method: "PATCH",
  //   headers: {
  //     "Content-Type": "application/json"
  //   },
  //   body: JSON.stringify({ password: password })
  // })
}

