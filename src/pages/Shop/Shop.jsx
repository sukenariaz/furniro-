import { useState } from "react";

import styles from "./Shop.module.css";

import PageBanner from "../../components/PageBanner/PageBanner";
import FilterBar from "../../components/FilterBar/FilterBar";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import Pagination from "../../components/Pagination/Pagination";
import Features from "../../components/Features/Features";

const Shop = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className={styles.shop}>
      <PageBanner
        title="Shop"
        breadcrumb={["Home", "Shop"]}
      />

      <FilterBar />

      <ProductGrid
        page={currentPage}
        limit={16}
      />

      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <Features />
    </div>
  );
};

export default Shop;
