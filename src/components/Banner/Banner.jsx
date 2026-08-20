import styles from "./Banner.module.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import room1 from "../../assets/images/banner/room1.png";
import room2 from "../../assets/images/banner/room2.png";
import room3 from "../../assets/images/banner/room3.png";
import room4 from "../../assets/images/banner/room4.png";

const rooms = [
  {
    id: 1,
    image: room1,
    number: "01",
    category: "Bed Room",
    title: "Inner Peace",
  },
  {
    id: 2,
    image: room2,
    number: "02",
    category: "Living Room",
    title: "Modern Space",
  },
  {
    id: 3,
    image: room3,
    number: "03",
    category: "Dining Room",
    title: "Cozy Dining",
  },
  {
    id: 4,
    image: room4,
    number: "04",
    category: "Kitchen",
    title: "Minimal Kitchen",
  },
];

const Banner = () => {
  return (
    <section className={styles.banner}>
      <div className={styles.container}>
        {/* Left Content */}

        <div className={styles.left}>
          <h2 className={styles.title}>
            50+ Beautiful rooms
            <br />
            inspiration
          </h2>

          <p className={styles.description}>
            Our designer already made a lot of beautiful prototype of rooms
            that inspire you.
          </p>

          <button className={styles.button}>
            Explore More
          </button>
        </div>

        {/* Right Slider */}

        <div className={styles.right}>
          <Swiper
            modules={[Navigation, Pagination]}
            loop={true}
            speed={700}
            spaceBetween={24}
            slidesPerView={1.35}
            navigation={{
              nextEl: ".banner-next",
              prevEl: ".banner-prev",
            }}
            pagination={{
              clickable: true,
              el: ".banner-pagination",
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 18,
              },

              768: {
                slidesPerView: 1.15,
                spaceBetween: 20,
              },

              1024: {
                slidesPerView: 1.35,
                spaceBetween: 24,
              },

              1280: {
                slidesPerView: 1.55,
                spaceBetween: 24,
              },
            }}
            className={styles.swiper}
          >
            {rooms.map((room) => (
              <SwiperSlide key={room.id}>
                <div className={styles.slide}>
                  <img
                    src={room.image}
                    alt={room.title}
                  />

                  <div className={styles.info}>
                    <span className={styles.subtitle}>
                      {room.number}

                      <div className={styles.line}></div>

                      {room.category}
                    </span>

                    <h3>{room.title}</h3>

                    <button className={styles.cardArrow}>
                      →
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation */}

          <button
            className={`banner-prev ${styles.prev}`}
            aria-label="Previous Slide"
          >
            ←
          </button>

          <button
            className={`banner-next ${styles.next}`}
            aria-label="Next Slide"
          >
            →
          </button>

          {/* Pagination */}

          <div
            className={`banner-pagination ${styles.pagination}`}
          ></div>
        </div>
      </div>
    </section>
  );
};

export default Banner;