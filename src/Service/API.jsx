import axios from "axios";

const API_URL = "https://www.themealdb.com/api/json/v1/1";

export function searchMealByName(name) {
  return axios.get(`${API_URL}/search.php?s=${name}`);
}

export function getCategories() {
  return axios.get(`${API_URL}/categories.php`);
}

export function filterByCategory(category) {
  return axios.get(`${API_URL}/filter.php?c=${category}`);
}
