import axios from 'axios';

const kudagoApi = axios.create({
  baseURL: '/kudago-api',
  timeout: 7000
});

export const searchKudaGoEvents = async (keyword: string) => {
  const baseParams = {
    text_format: 'text',
    fields: 'id,title',
    page_size: 5,
    text: keyword
  };

  const { data } = await kudagoApi.get('/events/', {
    params: {
      ...baseParams,
      location: 'spb'
    }
  });

  const primary = (data.results ?? []) as Array<{ id: number; title: string }>;
  if (primary.length > 0) {
    return primary;
  }

  const { data: fallbackData } = await kudagoApi.get('/events/', {
    params: baseParams
  });

  return (fallbackData.results ?? []) as Array<{ id: number; title: string }>;
};
