export interface DadataResponse {
  suggestions: AddressSuggestion[];
}

export interface AddressSuggestion {
  value: string;
  data: {
    geo_lat: string | null;
    geo_lon: string | null;
  };
}