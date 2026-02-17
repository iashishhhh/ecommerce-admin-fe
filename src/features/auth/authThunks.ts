import { createAsyncThunk } from "@reduxjs/toolkit"
import { loginAPI, registerAPI } from "@/services/authService"

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials: { email: string; password: string }, thunkAPI) => {
    try {
      const response = await loginAPI(credentials)
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Login failed"
      )
    }
  }
)

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (data: {name: string, email: string, password: string }, thunkAPI) => {
    try {
      const response = await registerAPI(data)
      return response.data
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Login failed"
      )
    }
  }
)