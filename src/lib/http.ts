import { fetcher } from "./utils";

const BASE_URL = 'http://localhost:3000/api/v1';

export function getProjects() {
  return fetcher(`${BASE_URL}/projects`);
}
