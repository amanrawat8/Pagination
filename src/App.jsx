import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const ProductCard = ({image, title}) => {
  return <div className='product-card'>
    <img src={image} alt={title} className='product-img' />
    <span>{title}</span>
  </div>
} 

const PAGE_SIZE = 10;


function App() {

  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  
  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/products?limit=500");
    const json = await data.json();
    setProducts(json.products);

  }

  useEffect(() => {
    fetchData();

  }, []);

  const totalProducts = products.length;
  const noOfPages = Math.ceil(totalProducts / PAGE_SIZE);
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const handlePageChnage = (n) => {
    setCurrentPage(n);
  }

  const goToNextPage =  () => {
    setCurrentPage((prev) => prev + 1)
  }

  const goToPreviousPage = () => {
    setCurrentPage((prev) => prev - 1);
  }

  return !products.length ? (
    <h1>No Products found</h1>
  ) : (
    <div>
      <h1>pagination</h1>  


      <div className='products-container'>
        {
          products.slice(start, end).map(p => <ProductCard key={p.id} image={p.thumbnail} title={p.title} />)
        }
      </div>

      <div className='pagination-container'>
        <button disabled={currentPage === 0} className='page-number' onClick={() => goToPreviousPage()}>Left</button>

        {[...Array(noOfPages).keys()].map((n) => (
          <button className={"page-number" + (n === currentPage ? " active" : "")} key={n} onClick={() => handlePageChnage(n)}  >{n}</button>
        ))}

        <button disabled={currentPage === noOfPages - 1} className='page-number' onClick={() => goToNextPage()}>Right</button>
      </div>

      
    </div>
  )
}

export default App
