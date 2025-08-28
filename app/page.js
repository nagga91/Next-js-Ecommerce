import Image from "next/image";
import styles from "./page.module.css";
import ProductList from "@/components/ProductList/page";
import Hero from "@/components/Hero/page";


export default function Home() {
  
  return (
    <div>
        <Hero/>
      <section className="productsSection">
        <h1>
          Featured Products
        </h1>
        <div>
           <ProductList/> 
        </div>
      </section>
    </div>
  );
}
