
import axios from "axios";
import type {
  SolarRequest,
  SolarResponse
} from "../types";

const API_URL = "http://127.0.0.1:8000/api";

export const calculateSolar = async (
  data: SolarRequest
): Promise<SolarResponse> => {
  const response = await axios.post<SolarResponse>(
    `${API_URL}/calculate`,
    data
  );

  return response.data;
};
