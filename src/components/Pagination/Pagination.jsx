import styles from "./Pagination.module.css";


const Pagination = ({currentPage, setCurrentPage}) => {


  const pages = [1,2,3];


  return (
    <section className={styles.paginationSection}>

      <div className="container">

        <div className={styles.pagination}>


          {
            pages.map((page)=>(
              <button
                key={page}
                onClick={()=>setCurrentPage(page)}
                className={`${styles.btn} ${
                  currentPage === page 
                  ? styles.active 
                  : ""
                }`}
              >
                {page}
              </button>
            ))
          }


          <button
            className={`${styles.btn} ${styles.next}`}
            onClick={()=>
              setCurrentPage(currentPage + 1)
            }
          >
            Next
          </button>


        </div>

      </div>

    </section>
  );
};


export default Pagination;