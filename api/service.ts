import { Email } from "@/lib/types/email";
import axios from "axios";

const axiosInstance = axios.create();

const BASE_URL = "https://gist.githubusercontent.com/barbinbrad/13609dd592e31d8307dec955889e174d/raw/d9a29d9ff4053e5539e57bdd9e75c9fe527a0096/";

async function getEmails(): Promise<Email[]> {
    const response = await axiosInstance.get<Email[]>(BASE_URL);
    return response.data;
}

export { getEmails };
