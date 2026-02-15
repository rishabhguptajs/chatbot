import { getDummyResponse } from "./dummy-data";

export async function* simulateStream(
  userMessage: string
): AsyncGenerator<{
  content: string;
  done: boolean;
  citations?: { fileName: string; location: string; snippet?: string }[];
  products?: {
    id: string;
    name: string;
    price: string;
    originalPrice?: string;
    image: string;
    rating: number;
    reviews: number;
    badge?: string;
  }[];
}> {
  const { text, citations, products } = getDummyResponse();

  await new Promise((resolve) => setTimeout(resolve, 400));

  const words = text.split(" ");
  const chunkSize = Math.floor(Math.random() * 2) + 1;

  for (let i = 0; i < words.length; i += chunkSize) {
    const chunk = words.slice(i, i + chunkSize).join(" ");
    const isLast = i + chunkSize >= words.length;

    const delay = Math.floor(Math.random() * 30) + 15;
    await new Promise((resolve) => setTimeout(resolve, delay));

    yield {
      content: chunk + (isLast ? "" : " "),
      done: false,
    };
  }

  yield {
    content: "",
    done: true,
    citations,
    products,
  };
}
