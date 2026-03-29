export const getData =  async (url: string) => {
   const response =  await fetch(url);

   const data =  await response.json();

   console.log('getData helper', data);

   return data;
}