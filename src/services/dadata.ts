import axios from 'axios';
import type { DadataResponse, AddressSuggestion } from '../types';

const API_KEY = '7b280c6899c8997bd295f572778dea6392c0ca79';
const API_URL = 'https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address';

export const searchAddress = async (query: string): Promise<AddressSuggestion[]> => {
  if (!API_KEY) {
    console.error('DADATA API key is not set');
    return [];
  }

  try {
    const response = await axios.post<DadataResponse>(
      API_URL,
      { query },
      {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Token ${API_KEY}`
        }
      }
    );
    return response.data.suggestions;
  } catch (error) {
    console.error('Error searching address:', error);
    return [];
  }
};