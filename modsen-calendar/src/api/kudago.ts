import axios from 'axios';

const kudagoApi = axios.create({
  baseURL: 'https://kudago.com/public-api/v1.4',
  timeout: 7000
});

export const searchKudaGoEvents = async (keyword: string) => {
  const { data } = await kudagoApi.get('/events/', {
    params: {
      location: 'spb',
      text_format: 'text',
      fields: 'id,title',
      page_size: 5,
      q: keyword
    }
  });

  return (data.results ?? []) as Array<{ id: number; title: string }>;
};
