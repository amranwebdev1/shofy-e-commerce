import Banner from "@/Components/Banner"
import {getData} from "@/helper"
import ProductList from "@/Components/ProductList"

export default async function Home() {
  const endpoint = "https://dummyjson.com/products";
  const {products} = await getData(endpoint);
  return (
    <main> 
      <Banner />
      <ProductList products={products} />
    </main>
  );
}
