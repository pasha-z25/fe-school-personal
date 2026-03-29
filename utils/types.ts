export type Post =  {
  userId: number,
  id: number,
  title: string,
  body: string
};

export interface IPageProps {
  params: Promise<{
    id: string;
  }>;
}
