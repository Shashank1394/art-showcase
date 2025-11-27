
export interface Artwork {
  id: number;
  title: string;
  artist_display: string;
  date_display: string;
  medium_display: string;
  image_id: string;
  description?: string;
}

export interface ApiResponse {
  data: Artwork[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    total_pages: number;
    current_page: number;
  };
}

const API_BASE_URL = 'https://api.artic.edu/api/v1';

export async function getArtworks(page = 1, limit = 12): Promise<Artwork[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/artworks?page=${page}&limit=${limit}&fields=id,title,artist_display,date_display,medium_display,image_id,description`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch artworks');
    }

    const data: ApiResponse = await response.json();
    // Filter out artworks without images
    return data.data.filter((artwork) => artwork.image_id);
  } catch (error) {
    console.error('Error fetching artworks:', error);
    return [];
  }
}

export async function getArtworkById(id: number): Promise<Artwork | null> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/artworks/${id}?fields=id,title,artist_display,date_display,medium_display,image_id,description`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error(`Error fetching artwork ${id}:`, error);
    return null;
  }
}

export function getImageUrl(imageId: string, size = '843,'): string {
  return `https://www.artic.edu/iiif/2/${imageId}/full/${size}/0/default.jpg`;
}
